import{B as e,G as t,H as n,K as r,O as i,P as a,Q as o,T as s,U as c,V as l,X as u,Z as d,a as f,d as p,et as m,f as h,h as g,j as _,k as v,m as y,n as b,r as x,t as S,u as C,v as w,w as T,z as E}from"./OrbitControls-C1Y46LKW.js";var D=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;

  void main() {
    vUv = uv;
    vLocalPos = position;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,O=`
  uniform sampler2D uGrowthMap;
  uniform sampler2D uSoilAlbedoTex;
  uniform sampler2D uSoilNormalTex;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunIntensity;
  uniform vec2 uBrushUV;
  uniform float uBrushRadiusUV;
  uniform float uBrushSoftness;
  uniform float uBrushActive;
  uniform vec3 uBrushColor;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;

  void main() {
    vec3 baseN = normalize(vWorldNormal);
    vec3 L = normalize(uSunDir);
    vec3 V = normalize(cameraPosition - vWorldPos);

    vec4 growthData = texture2D(uGrowthMap, vUv);
    float grassAmount = growthData.r;

    // Sample seamless tiled soil textures at two scales (primary 8x8 tile + rotated 3x3 macro blend)
    vec2 tileUV1 = vUv * 8.0;
    mat2 rotMat = mat2(0.866, -0.5, 0.5, 0.866);
    vec2 tileUV2 = (rotMat * (vUv - 0.5)) * 3.2 + 0.5;

    vec4 albedoSample1 = texture2D(uSoilAlbedoTex, tileUV1);
    vec4 albedoSample2 = texture2D(uSoilAlbedoTex, tileUV2);

    vec4 normSample1 = texture2D(uSoilNormalTex, tileUV1);
    vec4 normSample2 = texture2D(uSoilNormalTex, tileUV2);

    // Blend fine tiled soil crumbs with macro tonal variation
    vec3 soilAlbedo = mix(albedoSample1.rgb, albedoSample2.rgb, 0.32);
    float microAO = mix(albedoSample1.a, albedoSample2.a, 0.3);

    // Unpack tangent-space normal perturbation from the tiled normal texture
    vec2 nXY1 = normSample1.rg * 2.0 - 1.0;
    vec2 nXY2 = normSample2.rg * 2.0 - 1.0;
    vec2 combinedNXY = nXY1 * 0.85 + nXY2 * 0.45;

    vec3 N = normalize(baseN + vec3(combinedNXY.x, 0.0, combinedNXY.y) * 0.48);

    // Rich moist garden topsoil & subtle mossy under-turf where grass is painted
    vec3 lushHumus = soilAlbedo * vec3(0.58, 0.62, 0.52);
    vec3 mossyTint = mix(lushHumus, vec3(0.14, 0.27, 0.12), 0.38);
    float moistureMask = smoothstep(0.02, 0.55, grassAmount);
    vec3 albedo = mix(soilAlbedo, mossyTint, moistureMask);

    // Subtle diorama edge vignette
    float edgeDist = max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)) * 2.0;
    float edgeVignette = 1.0 - smoothstep(0.90, 1.0, edgeDist) * 0.35;
    albedo *= edgeVignette;

    // Soft diffuse wrap + fine soil granule micro-specular
    float NdotL = max(0.0, dot(N, L));
    float wrapDiffuse = clamp((dot(N, L) + 0.22) / 1.22, 0.0, 1.0);
    float shadowFromGrass = 1.0 - grassAmount * 0.38;

    vec3 H = normalize(L + V + vec3(1e-6));
    float roughnessVal = normSample1.b;
    float specPower = mix(28.0, 10.0, roughnessVal);
    float spec = pow(max(0.0, dot(N, H)), specPower) * 0.07 * NdotL * (1.0 - grassAmount * 0.5);

    vec3 skyAmb = mix(vec3(0.38, 0.33, 0.29), vec3(0.54, 0.58, 0.65), N.y * 0.5 + 0.5);
    vec3 ambient = albedo * skyAmb * 0.82 * microAO;
    vec3 direct = (albedo * wrapDiffuse * shadowFromGrass * microAO + spec) * uSunColor * uSunIntensity;
    vec3 finalColor = ambient + direct;

    // Project interactive 3D Brush Ring + soft inner falloff preview onto the dirt
    if (uBrushActive > 0.5) {
      float dUV = distance(vUv, uBrushUV);
      if (dUV <= uBrushRadiusUV * 1.06) {
        float ringDist = abs(dUV - uBrushRadiusUV);
        float ringAlpha = 1.0 - smoothstep(0.0, 0.0045, ringDist);
        float innerRadius = uBrushRadiusUV * (1.0 - uBrushSoftness * 0.75);
        float innerRing = (1.0 - smoothstep(0.0, 0.003, abs(dUV - innerRadius))) * 0.45;
        float fillAlpha = (1.0 - smoothstep(innerRadius, uBrushRadiusUV, dUV)) * 0.18;

        float totalOverlay = clamp(ringAlpha * 0.9 + innerRing + fillAlpha, 0.0, 1.0);
        finalColor = mix(finalColor, uBrushColor, totalOverlay);
      }
    }

    gl_FragColor = vec4(finalColor, 1.0);
  }
`,k=`
  attribute vec3 aRootPos;
  attribute vec2 aRootUV;
  attribute float aBladeSeed;
  attribute float aYawAngle;

  uniform sampler2D uGrowthMap;
  uniform float uBladeHeight;
  uniform float uBladeDensity;
  uniform float uBladeBend;
  uniform float uTime;
  uniform float uWindStrength;
  uniform vec2 uBrushUV;
  uniform float uBrushRadiusUV;
  uniform float uBrushActive;

  varying float vHeight;
  varying float vRibbonU;
  varying float vBladeSeed;
  varying float vGrowthVal;
  varying float vColorVar;
  varying vec3 vWorldPos;
  varying vec3 vBladeTangent;
  varying vec3 vBladeNormal;

  void main() {
    float h = position.y;      // [0..1] along the 14-segment curved grass blade
    vHeight = h;
    vRibbonU = position.x;     // [-1..1] across the grass blade width
    vBladeSeed = aBladeSeed;

    // Sample live painted Growth & Combing Map
    vec4 growthSample = texture2D(uGrowthMap, aRootUV);
    float growth = growthSample.r;
    vec2 paintedComb = (growthSample.gb - 0.5) * 2.0;
    vGrowthVal = growth;
    vColorVar = growthSample.a;

    // Cull unpainted or density-filtered blades in vertex shader
    if (growth < 0.02 || aBladeSeed > uBladeDensity) {
      gl_Position = vec4(2.0, 2.0, 2.0, 0.0);
      return;
    }

    // Natural blade height with per-blade variation and smooth sprouting curve
    float seedVar = 0.75 + 0.52 * fract(aBladeSeed * 19.37);
    float sproutScale = smoothstep(0.02, 0.25, growth) * (0.25 + 0.75 * growth);
    float totalLen = uBladeHeight * sproutScale * seedVar;

    // Base blade orientation (random yaw combined with painted brush stroke combing direction)
    vec2 randDir = vec2(cos(aYawAngle), sin(aYawAngle));
    float combStrength = length(paintedComb);
    vec2 leanDir2D = normalize(mix(randDir, paintedComb / max(0.001, combStrength), clamp(combStrength * 1.4, 0.0, 0.92)));
    vec3 leanDir = vec3(leanDir2D.x, 0.0, leanDir2D.y);
    vec3 sideDir = vec3(-leanDir.z, 0.0, leanDir.x);

    // Traveling multi-wave wind gusts across the meadow
    float windPhase = aRootPos.x * 0.75 + aRootPos.z * 0.55 - uTime * 2.6 + aBladeSeed * 2.5;
    float gust = (sin(windPhase) + 0.45 * sin(windPhase * 2.3 + 1.2) + 0.25) * uWindStrength * 0.26;
    vec3 windVec = vec3(cos(0.35), 0.0, sin(0.35)) * gust;

    // Interactive brush parting when hovering/painting over existing grass
    vec3 brushPush = vec3(0.0);
    if (uBrushActive > 0.5) {
      vec2 deltaUV = aRootUV - uBrushUV;
      float dUV = length(deltaUV);
      if (dUV < uBrushRadiusUV && dUV > 1e-5) {
        vec2 push2D = (deltaUV / dUV) * pow(1.0 - dUV / uBrushRadiusUV, 1.5) * 0.38;
        brushPush = vec3(push2D.x, 0.0, push2D.y);
      }
    }

    // Botanical cantilever arch along h
    float arch = pow(h, 1.55);
    float bendAmount = (0.22 + 0.68 * uBladeBend) * totalLen;
    vec3 horizontalOffset = (leanDir * bendAmount + (windVec + brushPush) * totalLen) * arch;

    // Conserve approximate arc-length so bending lowers the tip slightly instead of stretching
    float horizDist = length(horizontalOffset);
    float verticalRise = max(0.02, h * totalLen - 0.28 * (horizDist * horizDist) / max(0.1, totalLen));

    vec3 spineLocal = aRootPos + vec3(horizontalOffset.x, verticalRise, horizontalOffset.z);

    // Instantaneous blade tangent d(spineLocal)/dh
    vec3 dHoriz = (leanDir * bendAmount + (windVec + brushPush) * totalLen) * (1.55 * pow(max(0.04, h), 0.55));
    vec3 localTangent = normalize(vec3(dHoriz.x, totalLen, dHoriz.z));

    // Taper blade width smoothly from base through mid-blade to sharp botanical point
    float baseWidth = 0.024 * (0.85 + 0.35 * sproutScale);
    float widthProfile = sin(h * 3.14159265 * 0.78) * (1.0 - pow(h, 1.65)) + 0.35 * (1.0 - h);
    float width = baseWidth * widthProfile;

    // V-shaped mid-rib fold across the blade width for crisp 3D botanical lighting
    float vFold = abs(position.x) * 0.28 * width;
    vec3 finalLocal = spineLocal + sideDir * (position.x * width) - leanDir * vFold;

    vec4 worldPosition = modelMatrix * vec4(finalLocal, 1.0);
    vWorldPos = worldPosition.xyz;
    vBladeTangent = normalize(mat3(modelMatrix) * localTangent);

    //Perturb blade normal left/right across the mid-rib V-crease
    vec3 faceNormal = normalize(cross(sideDir, localTangent) + sideDir * (position.x * 0.55));
    vBladeNormal = normalize(mat3(modelMatrix) * faceNormal);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,A=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform float uRoughness;
  uniform float uSpecular;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunIntensity;
  uniform float uRimIntensity;

  varying float vHeight;
  varying float vRibbonU;
  varying float vBladeSeed;
  varying float vGrowthVal;
  varying float vColorVar;
  varying vec3 vWorldPos;
  varying vec3 vBladeTangent;
  varying vec3 vBladeNormal;

  void main() {
    vec3 T = normalize(vBladeTangent);
    vec3 N = normalize(vBladeNormal);
    vec3 L = normalize(uSunDir);
    vec3 V = normalize(cameraPosition - vWorldPos);

    // 1. Botanical Root-to-Tip Chlorophyll Gradient + subtle warm/cool patch variation
    float hCurve = smoothstep(0.04, 0.95, pow(vHeight, 0.85));
    vec3 lushShift = mix(vec3(0.92, 0.96, 0.85), vec3(1.08, 1.03, 0.92), fract(vBladeSeed * 11.7 + vColorVar));
    vec3 albedo = mix(uBaseColor, uTipColor, hCurve) * lushShift;

    // Subtle mid-rib vein highlight along the center of the blade (vRibbonU == 0)
    float midRib = 1.0 - smoothstep(0.0, 0.22, abs(vRibbonU));
    albedo = mix(albedo, uTipColor * 1.15, midRib * 0.18 * vHeight);

    // 2. Soil Root Ambient Occlusion & Self-Shadowing
    float rootAO = mix(0.24, 1.0, pow(clamp(vHeight, 0.0, 1.0), 0.68));
    float NdotL = dot(N, L);
    float wrapDiffuse = clamp((abs(NdotL) * 0.65 + max(0.0, L.y) * 0.55), 0.0, 1.0);

    // 3. Anisotropic Kajiya-Kay / Marschner Blade Specular Sheen
    vec3 tShifted = normalize(T - N * 0.14);
    vec3 H = normalize(L + V + vec3(1e-6));
    float dotTH = clamp(dot(tShifted, H), -1.0, 1.0);
    float sinTH = sqrt(max(1e-5, 1.0 - dotTH * dotTH));
    float exponent = mix(180.0, 12.0, clamp(uRoughness * uRoughness, 0.0, 1.0));
    float normFactor = (exponent + 2.0) / 8.0;
    float specLobe = pow(sinTH, exponent) * normFactor * 0.085 * uSpecular * (0.2 + 0.8 * vHeight);
    vec3 specColor = specLobe * uSunColor * mix(vec3(1.0), uTipColor, 0.35);

    // 4. Subsurface Chlorophyll Sun Translucency (TT Backlight Glow)
    float backScatter = pow(clamp(dot(V, -L + N * 0.35), 0.0, 1.0), 2.6);
    float edgeTranslucency = pow(1.0 - abs(dot(N, V)), 2.0);
    vec3 subSurface = (backScatter * 0.85 + edgeTranslucency * 0.45) *
      uRimIntensity * uTipColor * uSunColor * (0.3 + 0.7 * vHeight);

    // 5. Sky & Ground Hemisphere Ambient
    vec3 skyAmb = mix(vec3(0.28, 0.38, 0.32), vec3(0.65, 0.82, 0.92), 0.5 + 0.5 * N.y);
    vec3 ambient = albedo * skyAmb * 0.62 * rootAO;
    vec3 direct = (albedo * wrapDiffuse + specColor) * uSunColor * uSunIntensity * rootAO;

    gl_FragColor = vec4(ambient + direct + subSurface, 1.0);
  }
`,j=/^#[0-9a-fA-F]{6}$/;function ee(e,t,n,r){let i=Number(e);return Number.isFinite(i)?Math.max(t,Math.min(n,i)):r}function te(e,t){return typeof e==`string`&&j.test(e.trim())?e.trim():t}var ne=[{name:`Spring Meadow`,baseColor:`#14532d`,tipColor:`#86efac`,bladeHeight:.58,bladeDensity:.9,bladeBend:.46,roughness:.32,specular:1.15,sunAngle:42,sunIntensity:1.45,rimIntensity:1.35,windStrength:1.05},{name:`Golden Steppe`,baseColor:`#5c3a11`,tipColor:`#fde047`,bladeHeight:.74,bladeDensity:.88,bladeBend:.62,roughness:.28,specular:1.35,sunAngle:-48,sunIntensity:1.55,rimIntensity:1.6,windStrength:1.45},{name:`Cyber Grove`,baseColor:`#0f172a`,tipColor:`#38bdf8`,bladeHeight:.52,bladeDensity:.95,bladeBend:.38,roughness:.2,specular:1.65,sunAngle:25,sunIntensity:1.3,rimIntensity:1.85,windStrength:.85},{name:`Sakura Lawn`,baseColor:`#4c1d95`,tipColor:`#f9a8d4`,bladeHeight:.48,bladeDensity:.92,bladeBend:.5,roughness:.3,specular:1.25,sunAngle:55,sunIntensity:1.4,rimIntensity:1.45,windStrength:.95}];function re(e,t,n){e.replaceChildren();let r=document.getElementById(`mobile-sheet-backdrop`);r||(r=document.createElement(`div`),r.id=`mobile-sheet-backdrop`,r.className=`mobile-sheet-backdrop`,r.setAttribute(`aria-hidden`,`true`),document.body.appendChild(r));let i=document.getElementById(`mobile-controls-btn`);i||(i=document.createElement(`button`),i.id=`mobile-controls-btn`,i.type=`button`,i.className=`mobile-controls-btn`,i.setAttribute(`aria-label`,`Open grass brush controls`),i.setAttribute(`aria-expanded`,`false`),document.body.appendChild(i)),i.replaceChildren();let a=document.createElement(`span`);a.className=`mobile-controls-btn-dot`;let o=document.createElement(`span`);o.className=`mobile-controls-btn-label`,o.textContent=`Controls`,i.appendChild(a),i.appendChild(o);let s=document.createElement(`div`);s.className=`mobile-sheet-handle-wrap`,s.setAttribute(`aria-hidden`,`true`);let c=document.createElement(`div`);c.className=`mobile-sheet-handle`,s.appendChild(c),e.appendChild(s);let l=document.createElement(`div`);l.className=`ui-header`;let u=document.createElement(`div`);u.className=`ui-title-wrap`;let d=document.createElement(`span`);d.className=`ui-dot`;let f=document.createElement(`span`);f.className=`ui-title`,f.textContent=`GPU Grass Brush`,u.appendChild(d),u.appendChild(f);let p=document.createElement(`button`);p.type=`button`,p.className=`ui-toggle-btn`;function m(){return window.matchMedia(`(max-width: 768px)`).matches}function h(t){let n=!!t;if(e.classList.toggle(`mobile-sheet-open`,n),r.classList.toggle(`active`,n),document.body.classList.toggle(`mobile-sheet-active`,n),m())p.textContent=n?`Done`:`Controls`,i.setAttribute(`aria-expanded`,String(n));else{let t=e.classList.contains(`collapsed`);p.textContent=t?`Show`:`Hide`}}p.textContent=m()?`Done`:`Hide`,i.addEventListener(`click`,e=>{e.stopPropagation(),h(!0)}),r.addEventListener(`click`,e=>{e.stopPropagation(),h(!1)}),s.addEventListener(`click`,e=>{e.stopPropagation(),m()&&h(!1)}),p.addEventListener(`click`,t=>{if(t.stopPropagation(),m()){h(!e.classList.contains(`mobile-sheet-open`));return}let n=e.classList.toggle(`collapsed`);p.textContent=n?`Show`:`Hide`}),l.appendChild(u),l.appendChild(p),e.appendChild(l);let g=document.createElement(`div`);g.className=`ui-body`,e.appendChild(g);let _={},v={},y={};function b(e){let t=document.createElement(`section`);t.className=`ui-section`;let n=document.createElement(`div`);return n.className=`ui-section-title`,n.textContent=e,t.appendChild(n),g.appendChild(t),t}function x(e,r,i,a,o,s,c){let l=document.createElement(`div`);l.className=`control-row`;let u=document.createElement(`div`);u.className=`control-label-row`;let d=document.createElement(`span`);d.className=`control-label`,d.textContent=i;let f=document.createElement(`span`);f.className=`control-val`,f.textContent=c(t[r]),u.appendChild(d),u.appendChild(f);let p=document.createElement(`input`);p.type=`range`,p.min=String(a),p.max=String(o),p.step=String(s),p.value=String(t[r]),p.setAttribute(`aria-label`,i),p.addEventListener(`input`,()=>{let e=ee(p.value,a,o,t[r]);t[r]=e,f.textContent=c(e),n.onChange(r,e)}),l.appendChild(u),l.appendChild(p),e.appendChild(l),_[r]={input:p,valSpan:f,formatFn:c}}let S=b(`Paint Brush Settings`),C=document.createElement(`div`);C.className=`mode-row`;for(let e of[{id:`grow`,label:`Grow`},{id:`erase`,label:`Mow / Cut`},{id:`comb`,label:`Comb`}]){let r=document.createElement(`button`);r.type=`button`,r.className=`mode-btn${t.brushMode===e.id?` active`:``}`,r.textContent=e.label,r.addEventListener(`click`,()=>{t.brushMode=e.id,Object.keys(y).forEach(t=>{y[t].classList.toggle(`active`,t===e.id)}),n.onChange(`brushMode`,e.id)}),C.appendChild(r),y[e.id]=r}S.appendChild(C),x(S,`brushRadius`,`Brush Radius`,.25,3.2,.05,e=>`${e.toFixed(2)} m`),x(S,`brushStrength`,`Growth Flow Rate`,.08,1,.02,e=>`${Math.round(e*100)}%`),x(S,`brushSoftness`,`Edge Softness`,.1,1,.02,e=>`${Math.round(e*100)}%`);let w=document.createElement(`div`);w.className=`action-row`;let T=document.createElement(`button`);T.type=`button`,T.className=`action-btn`,T.textContent=`Clear Dirt`,T.addEventListener(`click`,()=>n.onClearDirt());let E=document.createElement(`button`);E.type=`button`,E.className=`action-btn`,E.textContent=`Fill Meadow`,E.addEventListener(`click`,()=>n.onFillMeadow()),w.appendChild(T),w.appendChild(E),S.appendChild(w);let D=b(`Grass & Physical Shading`);x(D,`bladeHeight`,`Blade Height`,.15,1.2,.02,e=>`${Math.round(e*100)} cm`),x(D,`bladeDensity`,`Blade Density`,.15,1,.01,e=>`${Math.round(e*100)}% (${Math.round(e*100)}k)`),x(D,`bladeBend`,`Blade Arch / Droop`,0,1,.02,e=>`${Math.round(e*100)}%`);let O=document.createElement(`div`);O.className=`color-grid`;function k(e,r){let i=document.createElement(`label`);i.className=`color-cell`;let a=document.createElement(`span`);a.textContent=r;let o=document.createElement(`input`);o.type=`color`,o.value=te(t[e],`#86efac`),o.setAttribute(`aria-label`,r),o.addEventListener(`input`,()=>{let r=te(o.value,t[e]);t[e]=r,n.onChange(e,r)}),i.appendChild(a),i.appendChild(o),O.appendChild(i),v[e]=o}k(`baseColor`,`Root Color`),k(`tipColor`,`Tip Color`),D.appendChild(O),x(D,`roughness`,`Roughness`,.06,.95,.01,e=>e.toFixed(2)),x(D,`specular`,`Specular Sheen`,0,2,.02,e=>e.toFixed(2));let A=b(`Sun Lighting & Wind`);x(A,`sunAngle`,`Sun Direction`,-180,180,1,e=>`${Math.round(e)}°`),x(A,`sunIntensity`,`Sun Intensity`,.2,2.5,.05,e=>e.toFixed(2)),x(A,`rimIntensity`,`Sun Translucency`,0,2.5,.05,e=>e.toFixed(2)),x(A,`windStrength`,`Wind Breeze`,0,2.5,.05,e=>e.toFixed(2));let j=document.createElement(`div`);j.className=`preset-row`;for(let e of ne){let r=document.createElement(`button`);r.type=`button`,r.className=`preset-btn`,r.textContent=e.name,r.addEventListener(`click`,()=>{Object.keys(e).forEach(r=>{r!==`name`&&(t[r]=e[r],_[r]&&(_[r].input.value=String(e[r]),_[r].valSpan.textContent=_[r].formatFn(e[r])),v[r]&&(v[r].value=e[r]),n.onChange(r,e[r]))})}),j.appendChild(r)}A.appendChild(j)}var M=document.getElementById(`canvas-container`),ie=document.getElementById(`ui-root`),ae=document.getElementById(`hud-hint`);ae&&(ae.textContent=`Left-drag on dirt to paint grass · Hold Shift + drag (or drag background) to orbit camera · Scroll to zoom`);var N=11.5,P=1e5,F=256,I={...ne[0],brushMode:`grow`,brushRadius:1.2,brushStrength:.55,brushSoftness:.65},L=new m({antialias:!0,powerPreference:`high-performance`,alpha:!0});L.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),L.setSize(window.innerWidth,window.innerHeight),L.toneMapping=4,L.toneMappingExposure=1.06,M.appendChild(L.domElement);var R=new t,z=new E(42,window.innerWidth/window.innerHeight,.1,80);z.position.set(0,6.8,9.8);var B=new S(z,L.domElement);B.enableDamping=!0,B.dampingFactor=.06,B.minDistance=2.8,B.maxDistance=24,B.maxPolarAngle=Math.PI*.47,B.target.set(0,0,0);function oe(e,t){let n=(e*e+t*t)/(N*N*.25),r=Math.max(0,1-n*.35)*.22,i=Math.sin(e*.45+.4)*Math.cos(t*.42-.3)*.18+Math.sin(e*.95-t*.8)*.06,a=Math.sin(e*2.4+Math.cos(t*2.1))*.025+Math.cos(t*3.8-Math.sin(e*3.3))*.014+Math.sin(e*7.5+t*6.8)*.006;return r+i+a}var V=new Uint8Array(F*F*4);function se(e=0){for(let t=0;t<F*F;t++){let n=t*4;V[n]=e,V[n+1]=128,V[n+2]=128,V[n+3]=t*73&255}}function H(e,t,n,r,i,a,o,s){let c=n/N,l=Math.max(0,Math.floor((e-c)*F)),u=Math.min(255,Math.ceil((e+c)*F)),d=Math.max(0,Math.floor((t-c)*F)),f=Math.min(255,Math.ceil((t+c)*F)),p=c*(1-i*.82);for(let n=d;n<=f;n++){let i=(n+.5)/F-t;for(let t=l;t<=u;t++){let l=(t+.5)/F-e,u=Math.sqrt(l*l+i*i);if(u>c)continue;let d=1;if(u>p&&c>p){let e=(u-p)/(c-p);d=1-e*e*(3-2*e)}let f=(n*F+t)*4,m=d*r;if(a===`grow`){let e=V[f]/255,t=Math.min(1,e+m*.42);V[f]=Math.round(t*255)}else if(a===`erase`){let e=V[f]/255,t=Math.max(0,e-m*.55);V[f]=Math.round(t*255)}if(a===`grow`||a===`comb`){let e=Math.min(1,m*(a===`comb`?.65:.25)),t=V[f+1]/255*2-1,n=V[f+2]/255*2-1,r=Math.max(-1,Math.min(1,t*(1-e)+o*e)),i=Math.max(-1,Math.min(1,n*(1-e)+s*e));V[f+1]=Math.round((r*.5+.5)*255),V[f+2]=Math.round((i*.5+.5)*255)}}}}se(0),H(.5,.5,1.85,1,.75,`grow`,.2,.1),H(.38,.45,1.15,.9,.7,`grow`,-.15,.2);var U=new y(V,F,F,l,u);U.wrapS=C,U.wrapT=C,U.minFilter=i,U.magFilter=i,U.needsUpdate=!0;function ce(e,t=512){let n=new Float32Array(t*t),r=new Uint8Array(t*t*4),a=new Uint8Array(t*t*4);function o(e,t,n){let r=(e%n+n)%n,i=(t%n+n)%n,a=r*374761393+i*668265263+n*0x55fdc781|0;return a=(a^a>>13)*0x4bf19f61|0,((a^a>>16)>>>0)/4294967296}function s(e,t,n){let r=e*n,i=t*n,a=Math.floor(r),s=Math.floor(i),c=r-a,l=i-s,u=c*c*(3-2*c),d=l*l*(3-2*l),f=o(a,s,n),p=o(a+1,s,n),m=o(a,s+1,n),h=o(a+1,s+1,n),g=f+(p-f)*u;return g+(m+(h-m)*u-g)*d}for(let e=0;e<t;e++){let i=e/t;for(let a=0;a<t;a++){let c=a/t,l=s(c,i,8),u=s(c,i,16),d=s(c,i,32),f=s(c,i,64),p=s(c,i,128),m=o(a,e,t),h=l*.26+u*.24+d*.22+f*.16+p*.08+m*.04;n[e*t+a]=h;let g=Math.max(0,Math.min(1,(h-.18)/.64)),_=s(c+.31,i+.17,12),v=44+g*54+(_-.5)*18+(m-.5)*14,y=30+g*37+(_-.5)*12+(m-.5)*10,b=20+g*24+(_-.5)*8+(m-.5)*8,x=Math.max(.45,Math.min(1,.52+g*.55)),S=(e*t+a)*4;r[S]=Math.max(0,Math.min(255,Math.round(v))),r[S+1]=Math.max(0,Math.min(255,Math.round(y))),r[S+2]=Math.max(0,Math.min(255,Math.round(b))),r[S+3]=Math.round(x*255)}}let d=5.5;for(let e=0;e<t;e++){let r=(e-1+t)%t,i=(e+1)%t;for(let o=0;o<t;o++){let s=(o-1+t)%t,c=(o+1)%t,l=n[e*t+s],u=n[e*t+c],f=n[r*t+o],p=n[i*t+o],m=(l-u)*d,h=(f-p)*d,g=1,_=Math.sqrt(m*m+h*h+g*g)||1;m/=_,h/=_,g/=_;let v=n[e*t+o],y=Math.max(.55,Math.min(.95,.9-v*.25)),b=(e*t+o)*4;a[b]=Math.round((m*.5+.5)*255),a[b+1]=Math.round((h*.5+.5)*255),a[b+2]=Math.round(y*255),a[b+3]=255}}let f=e.capabilities.getMaxAnisotropy(),p=new y(r,t,t,l,u);p.wrapS=c,p.wrapT=c,p.generateMipmaps=!0,p.minFilter=v,p.magFilter=i,p.anisotropy=f,p.needsUpdate=!0;let m=new y(a,t,t,l,u);return m.wrapS=c,m.wrapT=c,m.generateMipmaps=!0,m.minFilter=v,m.magFilter=i,m.anisotropy=f,m.needsUpdate=!0,{albedoTex:p,normalTex:m}}var{albedoTex:le,normalTex:ue}=ce(L,512),W=new e(N,N,160,160);W.rotateX(-Math.PI/2);var G=W.attributes.position;for(let e=0;e<G.count;e++){let t=G.getX(e),n=G.getZ(e);G.setY(e,oe(t,n))}W.computeVertexNormals();var K={uGrowthMap:{value:U},uSoilAlbedoTex:{value:le},uSoilNormalTex:{value:ue},uBladeHeight:{value:I.bladeHeight},uBladeDensity:{value:I.bladeDensity},uBladeBend:{value:I.bladeBend},uBaseColor:{value:new h(I.baseColor)},uTipColor:{value:new h(I.tipColor)},uRoughness:{value:I.roughness},uSpecular:{value:I.specular},uSunDir:{value:new o(.5,.8,.5).normalize()},uSunColor:{value:new h(`#fffbeb`)},uSunIntensity:{value:I.sunIntensity},uRimIntensity:{value:I.rimIntensity},uTime:{value:0},uWindStrength:{value:I.windStrength},uBrushUV:{value:new d(.5,.5)},uBrushRadiusUV:{value:I.brushRadius/N},uBrushSoftness:{value:I.brushSoftness},uBrushActive:{value:0},uBrushColor:{value:new h(`#4ade80`)}},de=new r({vertexShader:D,fragmentShader:O,uniforms:K}),fe=new _(W,de);fe.name=`SculptedDirtPatch`,R.add(fe);var pe=new x(11.56,.28,11.56),me=new a({color:`#3d281a`,roughness:.92}),he=new _(pe,me);he.position.y=-.14,R.add(he);var ge=new x(11.72,.36,11.72),_e=new a({color:`#1b140e`,roughness:.95}),ve=new _(ge,_e);ve.position.y=-.44,R.add(ve);var q=new g(`#fffbeb`,1.6);q.position.set(5,8,5),R.add(q),R.add(new b(`#475569`,.8));function ye(e=14){let t=[],n=[];for(let n=0;n<=e;n++){let r=n/e;t.push(-1,r,0),t.push(1,r,0)}for(let t=0;t<e;t++){let e=t*2,r=e+2;n.push(e,e+1,r),n.push(e+1,r+1,r)}let r=new f;return r.setAttribute(`position`,new w(t,3)),r.setIndex(n),r}var be=ye(14),J=new s;J.index=be.index,J.attributes.position=be.attributes.position;var Y=new Float32Array(P*3),xe=new Float32Array(P*2),Se=new Float32Array(P),Ce=new Float32Array(P),we=987654321,Te=()=>(we=we*1664525+0x3c6ef35f>>>0,we/4294967296),Ee=11.06;for(let e=0;e<P;e++){let t=(Te()-.5)*Ee,n=(Te()-.5)*Ee,r=oe(t,n),i=t/N+.5,a=.5-n/N;Y[e*3]=t,Y[e*3+1]=r,Y[e*3+2]=n,xe[e*2]=i,xe[e*2+1]=a,Se[e]=e/P,Ce[e]=Te()*Math.PI*2}J.setAttribute(`aRootPos`,new T(Y,3)),J.setAttribute(`aRootUV`,new T(xe,2)),J.setAttribute(`aBladeSeed`,new T(Se,1)),J.setAttribute(`aYawAngle`,new T(Ce,1)),J.instanceCount=Math.floor(P*I.bladeDensity);var De=new r({vertexShader:k,fragmentShader:A,uniforms:K,side:2}),Oe=new _(J,De);Oe.name=`GPUInstancedGrass100k`,Oe.frustumCulled=!1,R.add(Oe);function ke(){let e=I.sunAngle*Math.PI/180,t=Math.sin(e)*3.5,n=2.6,r=Math.cos(e)*3.5;q.position.set(t*2,n*2,r*2),q.intensity=I.sunIntensity*1.25,K.uSunDir.value.set(t,n,r).normalize(),K.uSunIntensity.value=I.sunIntensity,K.uRimIntensity.value=I.rimIntensity,K.uBrushRadiusUV.value=I.brushRadius/N,K.uBrushSoftness.value=I.brushSoftness,I.brushMode===`grow`?K.uBrushColor.value.set(`#4ade80`):I.brushMode===`erase`?K.uBrushColor.value.set(`#fb7185`):K.uBrushColor.value.set(`#38bdf8`)}ke(),re(ie,I,{onChange(e,t){switch(e){case`brushMode`:case`brushRadius`:case`brushSoftness`:case`sunAngle`:case`sunIntensity`:case`rimIntensity`:ke();break;case`bladeHeight`:K.uBladeHeight.value=t;break;case`bladeDensity`:K.uBladeDensity.value=t,J.instanceCount=Math.floor(P*t);break;case`bladeBend`:K.uBladeBend.value=t;break;case`baseColor`:K.uBaseColor.value.set(t);break;case`tipColor`:K.uTipColor.value.set(t);break;case`roughness`:K.uRoughness.value=t;break;case`specular`:K.uSpecular.value=t;break;case`windStrength`:K.uWindStrength.value=t}},onClearDirt(){se(0),U.needsUpdate=!0},onFillMeadow(){se(235),U.needsUpdate=!0}});var Ae=new n,je=new d,X=new d(.5,.5),Z=new d(.5,.5),Q=!1,$=!1;function Me(e,t){let n=(t.x-e.x)*N,r=-(t.y-e.y)*N,i=Math.hypot(n,r),a=.15,o=.05;i>.002&&(a=n/i,o=r/i);let s=Math.max(.004,I.brushRadius/N*.22),c=e.distanceTo(t),l=Math.max(1,Math.ceil(c/s));for(let n=1;n<=l;n++){let r=n/l;H(e.x+(t.x-e.x)*r,e.y+(t.y-e.y)*r,I.brushRadius,I.brushStrength*(1/Math.sqrt(l)),I.brushSoftness,I.brushMode,a,o)}U.needsUpdate=!0}window.addEventListener(`pointermove`,e=>{je.x=e.clientX/window.innerWidth*2-1,je.y=-(e.clientY/window.innerHeight)*2+1,Ae.setFromCamera(je,z);let t=Ae.intersectObject(fe,!1);t.length>0&&t[0].uv?(Z.copy(X),X.copy(t[0].uv),K.uBrushUV.value.copy(X),K.uBrushActive.value=1,Q=!0,M.style.cursor=`crosshair`,$&&Me(Z,X)):(Q=!1,K.uBrushActive.value=0,M.style.cursor=`grab`)}),L.domElement.addEventListener(`pointerdown`,e=>{e.button===0&&!e.shiftKey&&!e.altKey&&!e.metaKey&&Q&&($=!0,B.enabled=!1,Z.copy(X),Me(X,X))}),window.addEventListener(`pointerup`,()=>{$&&($=!1,B.enabled=!0)}),window.addEventListener(`resize`,()=>{z.aspect=window.innerWidth/window.innerHeight,z.updateProjectionMatrix(),L.setSize(window.innerWidth,window.innerHeight)});var Ne=new p,Pe=0;function Fe(){requestAnimationFrame(Fe);let e=Math.min(Ne.getDelta(),.033);Pe+=e,B.update(),$&&Q&&(H(X.x,X.y,I.brushRadius,I.brushStrength*e*2.4,I.brushSoftness,I.brushMode,.15,.08),U.needsUpdate=!0),K.uTime.value=Pe,L.render(R,z)}Fe();