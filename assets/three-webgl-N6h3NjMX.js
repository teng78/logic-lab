import{U as yt,c as _r,N as Gt,S as gr,C as tt,R as vr,e as et,w as ke,V as Et,l as di,M as en,F as Sr,a as Ra,W as ui,b as Ot,d as nt,L as hn,H as Ht,D as Ft,B as xt,f as mn,g as ye,p as Er,h as pi,i as Mr,j as xr,A as fn,O as Tr,k as Rr,m as Ar,n as br,o as Cr,q as Pr,r as Lr,s as Dr,t as wr,u as Ur,v as Nr,x as Ir,y as yr,z as Or,Z as Fr,E as Br,G as zn,I as Gr,J as Hr,K as wt,P as hi,Q as In,T as Ct,X as Vr,Y as Wr,_ as Aa,$ as kr,a0 as ba,a1 as zr,a2 as Ca,a3 as Xr,a4 as Yr,a5 as Kr,a6 as tn,a7 as Ze,a8 as Pa,a9 as qr,aa as Kt,ab as xn,ac as Zr,ad as Qt,ae as un,af as nn,ag as _n,ah as Bt,ai as an,aj as La,ak as qt,al as mi,am as $r,an as jr,ao as Wt,ap as rn,aq as Ye,ar as Qr,as as yn,at as Jr,au as On,av as kt,aw as eo,ax as to,ay as Da,az as $t,aA as Be,aB as wa,aC as Ua,aD as Na,aE as Ia,aF as Cn,aG as ya,aH as Oa,aI as no,aJ as io,aK as ao,aL as ro,aM as oo,aN as so,aO as lo,aP as co,aQ as _i,aR as fo,aS as Tn,aT as uo,aU as gi,aV as vi,aW as Si,aX as po,aY as Ei,aZ as ho,a_ as $n,a$ as Xn,b0 as Fa,b1 as Ba,b2 as Ga,b3 as jn,b4 as Ha,b5 as mo,b6 as _o,b7 as go,b8 as vo,b9 as Va,ba as So,bb as Eo,bc as Mo,bd as Fn,be as Bn,bf as Gn,bg as Hn,bh as Mi,bi as xi,bj as Ti,bk as Ri,bl as Ai,bm as bi,bn as Ci,bo as Pi,bp as Li,bq as Yn,br as Di,bs as wi,bt as Ui,bu as Ni,bv as Ii,bw as yi,bx as Oi,by as Fi,bz as Bi,bA as Gi,bB as Hi,bC as Vi,bD as Wi,bE as ki,bF as zi,bG as Xi,bH as Yi,bI as Ki,bJ as qi,bK as Zi,bL as Kn,bM as $i,bN as Wa,bO as ji,bP as ka,bQ as xo,bR as To,bS as Qi,bT as St,bU as Ro,bV as za,bW as Xa,bX as Ya,bY as Ka,bZ as qa,b_ as Za,b$ as $a,c0 as Rn,c1 as An,c2 as ja,c3 as on,c4 as Zt,c5 as qn,c6 as Ao,c7 as bo,c8 as Co,c9 as Po,ca as Lo,cb as Do,cc as wo,cd as Uo,ce as No,cf as Io,cg as Jt,ch as jt,ci as Ji,cj as ea,ck as yo,cl as Oo}from"./three-core-C7_8ndLn.js";function Qa(){let e=null,n=!1,t=null,i=null;function l(s,d){i=e.requestAnimationFrame(l),t(s,d)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(l),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function Fo(e){const n=new WeakMap;function t(x,P){const y=x.array,I=x.usage,g=y.byteLength,M=e.createBuffer();e.bindBuffer(P,M),e.bufferData(P,y,I),x.onUploadCallback();let R;if(y instanceof Float32Array)R=e.FLOAT;else if(typeof Float16Array<"u"&&y instanceof Float16Array)R=e.HALF_FLOAT;else if(y instanceof Uint16Array)R=e.UNSIGNED_SHORT;else if(y instanceof Int16Array)R=e.SHORT;else if(y instanceof Uint32Array)R=e.UNSIGNED_INT;else if(y instanceof Int32Array)R=e.INT;else if(y instanceof Int8Array)R=e.BYTE;else if(y instanceof Uint8Array)R=e.UNSIGNED_BYTE;else if(y instanceof Uint8ClampedArray)R=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+y);return{buffer:M,type:R,bytesPerElement:y.BYTES_PER_ELEMENT,version:x.version,size:g}}function i(x,P,y){const I=P.array,g=P.updateRanges;if(e.bindBuffer(y,x),g.length===0)e.bufferSubData(y,0,I);else{g.sort(l);let M=0;for(let R=1;R<g.length;R++){const B=g[M],f=g[R];f.start<=B.start+B.count+1?B.count=Math.max(B.count,f.start+f.count-B.start):(++M,g[M]=f)}g.length=M+1;for(let R=0,B=g.length;R<B;R++){const f=g[R];e.bufferSubData(y,f.start*I.BYTES_PER_ELEMENT,I,f.start,f.count)}P.clearUpdateRanges()}P.onUploadCallback()}function l(x,P){return x.start-P.start}function s(x){return x.isInterleavedBufferAttribute&&(x=x.data),n.get(x)}function d(x){x.isInterleavedBufferAttribute&&(x=x.data);const P=n.get(x);P&&(e.deleteBuffer(P.buffer),n.delete(x))}function E(x,P){if(x.isInterleavedBufferAttribute&&(x=x.data),x.isGLBufferAttribute){const I=n.get(x);(!I||I.version<x.version)&&n.set(x,{buffer:x.buffer,type:x.type,bytesPerElement:x.elementSize,version:x.version});return}const y=n.get(x);if(y===void 0)n.set(x,t(x,P));else if(y.version<x.version){if(y.size!==x.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(y.buffer,x,P),y.version=x.version}}return{get:s,remove:d,update:E}}var Bo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Go=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ho=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ko=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zo=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Xo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yo=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ko=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$o=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jo=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qo=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jo=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,es=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ts=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ns=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,is=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,as=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,os=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ss=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ls=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,cs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ds=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,us=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ps="gl_FragColor = linearToOutputTexel( gl_FragColor );",hs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ms=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_s=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gs=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ss=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Es=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ms=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ts=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rs=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,As=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cs=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ps=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ls=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ds=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ws=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Us=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ns=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Is=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ys=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Os=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fs=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bs=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gs=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Hs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ws=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ks=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zs=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xs=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ys=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ks=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qs=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zs=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$s=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,js=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qs=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Js=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,el=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nl=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,il=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,al=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ol=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ll=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ul=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,pl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ml=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_l=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,El=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ml=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xl=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rl=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Al=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bl=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ll=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dl=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wl=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ul=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Nl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Il=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ol=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bl=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hl=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,zl=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xl=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Yl=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Kl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ql=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zl=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$l=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ql=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jl=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ec=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tc=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nc=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ic=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ac=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rc=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oc=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sc=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lc=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cc=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fc=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dc=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,uc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pc=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hc=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mc=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_c=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ue={alphahash_fragment:Bo,alphahash_pars_fragment:Go,alphamap_fragment:Ho,alphamap_pars_fragment:Vo,alphatest_fragment:Wo,alphatest_pars_fragment:ko,aomap_fragment:zo,aomap_pars_fragment:Xo,batching_pars_vertex:Yo,batching_vertex:Ko,begin_vertex:qo,beginnormal_vertex:Zo,bsdfs:$o,iridescence_fragment:jo,bumpmap_pars_fragment:Qo,clipping_planes_fragment:Jo,clipping_planes_pars_fragment:es,clipping_planes_pars_vertex:ts,clipping_planes_vertex:ns,color_fragment:is,color_pars_fragment:as,color_pars_vertex:rs,color_vertex:os,common:ss,defaultnormal_vertex:ls,displacementmap_pars_vertex:cs,displacementmap_vertex:fs,emissivemap_fragment:ds,emissivemap_pars_fragment:us,colorspace_fragment:ps,colorspace_pars_fragment:hs,envmap_fragment:ms,envmap_common_pars_fragment:_s,envmap_pars_fragment:gs,envmap_pars_vertex:vs,envmap_physical_pars_fragment:Ls,envmap_vertex:Ss,fog_vertex:Es,fog_pars_vertex:Ms,fog_fragment:xs,fog_pars_fragment:Ts,gradientmap_pars_fragment:Rs,lightmap_pars_fragment:As,lights_lambert_fragment:bs,lights_lambert_pars_fragment:Cs,lights_pars_begin:Ps,lights_toon_fragment:Ds,lights_toon_pars_fragment:ws,lights_phong_fragment:Us,lights_phong_pars_fragment:Ns,lights_physical_fragment:Is,lights_physical_pars_fragment:ys,lights_fragment_begin:Os,lights_fragment_maps:Fs,lights_fragment_end:Bs,lightprobes_pars_fragment:Gs,logdepthbuf_fragment:Hs,logdepthbuf_pars_fragment:Vs,logdepthbuf_pars_vertex:Ws,logdepthbuf_vertex:ks,map_fragment:zs,map_pars_fragment:Xs,map_particle_fragment:Ys,map_particle_pars_fragment:Ks,metalnessmap_fragment:qs,metalnessmap_pars_fragment:Zs,morphinstance_vertex:$s,morphcolor_vertex:js,morphnormal_vertex:Qs,morphtarget_pars_vertex:Js,morphtarget_vertex:el,normal_fragment_begin:tl,normal_fragment_maps:nl,normal_pars_fragment:il,normal_pars_vertex:al,normal_vertex:rl,normalmap_pars_fragment:ol,clearcoat_normal_fragment_begin:sl,clearcoat_normal_fragment_maps:ll,clearcoat_pars_fragment:cl,iridescence_pars_fragment:fl,opaque_fragment:dl,packing:ul,premultiplied_alpha_fragment:pl,project_vertex:hl,dithering_fragment:ml,dithering_pars_fragment:_l,roughnessmap_fragment:gl,roughnessmap_pars_fragment:vl,shadowmap_pars_fragment:Sl,shadowmap_pars_vertex:El,shadowmap_vertex:Ml,shadowmask_pars_fragment:xl,skinbase_vertex:Tl,skinning_pars_vertex:Rl,skinning_vertex:Al,skinnormal_vertex:bl,specularmap_fragment:Cl,specularmap_pars_fragment:Pl,tonemapping_fragment:Ll,tonemapping_pars_fragment:Dl,transmission_fragment:wl,transmission_pars_fragment:Ul,uv_pars_fragment:Nl,uv_pars_vertex:Il,uv_vertex:yl,worldpos_vertex:Ol,background_vert:Fl,background_frag:Bl,backgroundCube_vert:Gl,backgroundCube_frag:Hl,cube_vert:Vl,cube_frag:Wl,depth_vert:kl,depth_frag:zl,distance_vert:Xl,distance_frag:Yl,equirect_vert:Kl,equirect_frag:ql,linedashed_vert:Zl,linedashed_frag:$l,meshbasic_vert:jl,meshbasic_frag:Ql,meshlambert_vert:Jl,meshlambert_frag:ec,meshmatcap_vert:tc,meshmatcap_frag:nc,meshnormal_vert:ic,meshnormal_frag:ac,meshphong_vert:rc,meshphong_frag:oc,meshphysical_vert:sc,meshphysical_frag:lc,meshtoon_vert:cc,meshtoon_frag:fc,points_vert:dc,points_frag:uc,shadow_vert:pc,shadow_frag:hc,sprite_vert:mc,sprite_frag:_c};class Qn extends Ot{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},l=[i,i,i,i,i,i];this.texture=new Ga(l),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new $n(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:Xn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xt,blending:Qt});s.uniforms.tEquirect.value=t;const d=new Kt(l,s),E=t.minFilter;return t.minFilter===hn&&(t.minFilter=wt),new jn(1,10,this).update(n,d),t.minFilter=E,d.geometry.dispose(),d.material.dispose(),this}clear(n,t=!0,i=!0,l=!0){const s=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(t,i,l);n.setRenderTarget(s)}}class Ja{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new jn(1,10,null),this._boxMesh=new Kt(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===on||n.mapping===Zt?(this._cubemapMaterial===null&&(this._cubemapMaterial=na(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ta(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){const l=this._boxMesh,s=this._cubeCamera;l.material=i,s.renderTarget=n,s.activeMipmapLevel=t;const d=n.width>>t;n.viewport.set(0,0,d,d),s.update(this._renderer,l),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=na(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ta(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Pn(e,n,t){return new Qn(e,{minFilter:hn,generateMipmaps:n,type:Ht,colorSpace:ja,depthBuffer:t})}function sn(e,n,t){return new tn({name:e,uniforms:n,vertexShader:Ue.cube_vert,fragmentShader:t,side:xt,blending:Qt,depthTest:!1,depthWrite:!1})}function ta(e){return sn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function na(e){return sn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const gc=256,ia=256,vc=512;class Sc{constructor(n){this._cubeMapGenerator=new Ja(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){const l=t*9-1,s=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,d=Math.min(Math.max(qn(6/s),16),gc),E=Math.min(2*d,ia),x=2/E,P=2/d,y=Math.max(Math.sqrt(Math.max(s*s-P*P/3-x*x/6,0)),.25*P);i!==null&&i.width!==d&&(i.dispose(),i=null),i===null&&(i=Pn(d,!1,!1),i.texture.minFilter=wt);const I=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=Ec());const g=this._blurMaterial.uniforms;return g.envMap.value=I.texture,g.falloff.value=-.5/(y*y),g.level.value=Math.log2(I.width/E),g.sourceSize.value=E,g.radius.value=d>16?Math.ceil(4*y/x):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){const t=n.image,l=n.mapping===on||n.mapping===Zt?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(qn(l),ia),vc);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pn(s,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}}function Ec(){return sn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const de={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},It={basic:{uniforms:St([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:St([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:St([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:St([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:St([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:St([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:St([de.points,de.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:St([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:St([de.common,de.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:St([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:St([de.sprite,de.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:St([de.common,de.displacementmap,{referencePosition:{value:new ye},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:St([de.lights,de.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};It.physical={uniforms:St([It.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const Sn={r:0,b:0,g:0},Mc=new en,er=new Be;er.set(-1,0,0,0,1,0,0,0,1);function xc(e,n,t,i,l,s){const d=new tt(0);let E=l===!0?0:1,x,P,y=null,I=0,g=null,M=new WeakMap,R=null;function B(L){let m=L.isScene===!0?L.background:null;if(m&&m.isTexture){const a=m.mapping;(a===on||a===Zt||a===Rn||a===An)&&L.backgroundBlurriness>0&&m.isPMREMTexture===!1?m=f(L):m=n.get(m)}return m}function f(L){const m=L.background;let a=M.get(L);a===void 0&&(a={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){a.texture.removeEventListener("dispose",a.onTextureDispose),a.texture=null,a.renderTarget.dispose(),a.renderTarget=null}},M.set(L,a));const p=L.backgroundBlurriness;if(a.texture!==m||a.version!==m.pmremVersion||a.blurriness!==p){const k=m.image;if(!(k&&(m.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;R===null&&(R=new Sc(e)),a.renderTarget=R.fromTexture(m,p,a.renderTarget),a.texture!==m&&(a.texture!==null&&a.texture.removeEventListener("dispose",a.onTextureDispose),m.addEventListener("dispose",a.onTextureDispose),a.texture=m),a.version=m.pmremVersion,a.blurriness=p}return a.renderTarget.texture}function c(L){let m=!1;const a=B(L);a===null?N(d,E):a&&a.isColor&&(N(a,1),m=!0);const p=e.xr.getEnvironmentBlendMode();p==="additive"?t.buffers.color.setClear(0,0,0,1,s):p==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(L,m){const a=B(m);a&&a.isCubeTexture?(P===void 0&&(P=new Kt(new $n(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Xn(It.backgroundCube.uniforms),vertexShader:It.backgroundCube.vertexShader,fragmentShader:It.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),P.geometry.deleteAttribute("normal"),P.geometry.deleteAttribute("uv"),P.onBeforeRender=function(p,k,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(P.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(P)),P.material.uniforms.envMap.value=a,P.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,P.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,P.material.uniforms.backgroundRotation.value.setFromMatrix4(Mc.makeRotationFromEuler(m.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&P.material.uniforms.backgroundRotation.value.premultiply(er),P.material.toneMapped=nt.getTransfer(a.colorSpace)!==Ye,(y!==a||I!==a.version||g!==e.toneMapping)&&(P.material.needsUpdate=!0,y=a,I=a.version,g=e.toneMapping),P.layers.enableAll(),L.unshift(P,P.geometry,P.material,0,0,null)):a&&a.isTexture&&(x===void 0&&(x=new Kt(new Fa(2,2),new tn({name:"BackgroundMaterial",uniforms:Xn(It.background.uniforms),vertexShader:It.background.vertexShader,fragmentShader:It.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),Object.defineProperty(x.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(x)),x.material.uniforms.t2D.value=a,x.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,x.material.toneMapped=nt.getTransfer(a.colorSpace)!==Ye,a.matrixAutoUpdate===!0&&a.updateMatrix(),x.material.uniforms.uvTransform.value.copy(a.matrix),(y!==a||I!==a.version||g!==e.toneMapping)&&(x.material.needsUpdate=!0,y=a,I=a.version,g=e.toneMapping),x.layers.enableAll(),L.unshift(x,x.geometry,x.material,0,0,null))}function N(L,m){L.getRGB(Sn,Ba(e)),t.buffers.color.setClear(Sn.r,Sn.g,Sn.b,m,s)}function A(){P!==void 0&&(P.geometry.dispose(),P.material.dispose(),P=void 0),x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),M=new WeakMap,R!==null&&(R.dispose(),R=null)}return{getClearColor:function(){return d},setClearColor:function(L,m=1){d.set(L),E=m,N(d,E)},getClearAlpha:function(){return E},setClearAlpha:function(L){E=L,N(d,E)},render:c,addToRenderList:S,dispose:A}}function Tc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},l=g(null);let s=l,d=!1;function E(O,Y,D,W,Q){let j=!1;const G=I(O,W,D,Y);s!==G&&(s=G,P(s.object)),j=M(O,W,D,Q),j&&R(O,W,D,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(j||d)&&(d=!1,A(O,Y,D,W),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function x(){return e.createVertexArray()}function P(O){return e.bindVertexArray(O)}function y(O){return e.deleteVertexArray(O)}function I(O,Y,D,W){const Q=W.wireframe===!0;let j=i[Y.id];j===void 0&&(j={},i[Y.id]=j);const G=O.isInstancedMesh===!0?O.id:0;let J=j[G];J===void 0&&(J={},j[G]=J);let K=J[D.id];K===void 0&&(K={},J[D.id]=K);let te=K[Q];return te===void 0&&(te=g(x()),K[Q]=te),te}function g(O){const Y=[],D=[],W=[];for(let Q=0;Q<t;Q++)Y[Q]=0,D[Q]=0,W[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:D,attributeDivisors:W,object:O,attributes:{},index:null}}function M(O,Y,D,W){const Q=s.attributes,j=Y.attributes;let G=0;const J=D.getAttributes();for(const K in J)if(J[K].location>=0){const Me=Q[K];let xe=j[K];if(xe===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(xe=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(xe=O.instanceColor)),Me===void 0||Me.attribute!==xe||xe&&Me.data!==xe.data)return!0;G++}return s.attributesNum!==G||s.index!==W}function R(O,Y,D,W){const Q={},j=Y.attributes;let G=0;const J=D.getAttributes();for(const K in J)if(J[K].location>=0){let Me=j[K];Me===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(Me=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(Me=O.instanceColor));const xe={};xe.attribute=Me,Me&&Me.data&&(xe.data=Me.data),Q[K]=xe,G++}s.attributes=Q,s.attributesNum=G,s.index=W}function B(){const O=s.newAttributes;for(let Y=0,D=O.length;Y<D;Y++)O[Y]=0}function f(O){c(O,0)}function c(O,Y){const D=s.newAttributes,W=s.enabledAttributes,Q=s.attributeDivisors;D[O]=1,W[O]===0&&(e.enableVertexAttribArray(O),W[O]=1),Q[O]!==Y&&(e.vertexAttribDivisor(O,Y),Q[O]=Y)}function S(){const O=s.newAttributes,Y=s.enabledAttributes;for(let D=0,W=Y.length;D<W;D++)Y[D]!==O[D]&&(e.disableVertexAttribArray(D),Y[D]=0)}function N(O,Y,D,W,Q,j,G){G===!0?e.vertexAttribIPointer(O,Y,D,Q,j):e.vertexAttribPointer(O,Y,D,W,Q,j)}function A(O,Y,D,W){B();const Q=W.attributes,j=D.getAttributes(),G=Y.defaultAttributeValues;for(const J in j){const K=j[J];if(K.location>=0){let te=Q[J];if(te===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(te=O.instanceColor)),te!==void 0){const Me=te.normalized,xe=te.itemSize,We=n.get(te);if(We===void 0)continue;const X=We.buffer,pe=We.type,ve=We.bytesPerElement,be=pe===e.INT||pe===e.UNSIGNED_INT||te.gpuType===Va;if(te.isInterleavedBufferAttribute){const he=te.data,Ie=he.isInterleavedBuffer===!0?he.stride:he.itemSize,gt=te.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Pe=0;Pe<K.locationSize;Pe++)c(K.location+Pe,he.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Pe=0;Pe<K.locationSize;Pe++)f(K.location+Pe);e.bindBuffer(e.ARRAY_BUFFER,X);for(let Pe=0;Pe<K.locationSize;Pe++)N(K.location+Pe,xe/K.locationSize,pe,Me,Ie*ve,(gt+xe/K.locationSize*Pe)*ve,be)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<K.locationSize;he++)c(K.location+he,te.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<K.locationSize;he++)f(K.location+he);e.bindBuffer(e.ARRAY_BUFFER,X);for(let he=0;he<K.locationSize;he++)N(K.location+he,xe/K.locationSize,pe,Me,xe*ve,xe/K.locationSize*he*ve,be)}}else if(G!==void 0){const Me=G[J];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(K.location,Me);break;case 3:e.vertexAttrib3fv(K.location,Me);break;case 4:e.vertexAttrib4fv(K.location,Me);break;default:e.vertexAttrib1fv(K.location,Me)}}}}S()}function L(){k();for(const O in i){const Y=i[O];for(const D in Y){const W=Y[D];for(const Q in W){const j=W[Q];for(const G in j)y(j[G].object),delete j[G];delete W[Q]}}delete i[O]}}function m(O){if(i[O.id]===void 0)return;const Y=i[O.id];for(const D in Y){const W=Y[D];for(const Q in W){const j=W[Q];for(const G in j)y(j[G].object),delete j[G];delete W[Q]}}delete i[O.id]}function a(O){for(const Y in i){const D=i[Y];for(const W in D){const Q=D[W];if(Q[O.id]===void 0)continue;const j=Q[O.id];for(const G in j)y(j[G].object),delete j[G];delete Q[O.id]}}}function p(O){for(const Y in i){const D=i[Y],W=O.isInstancedMesh===!0?O.id:0,Q=D[W];if(Q!==void 0){for(const j in Q){const G=Q[j];for(const J in G)y(G[J].object),delete G[J];delete Q[j]}delete D[W],Object.keys(D).length===0&&delete i[Y]}}}function k(){T(),d=!0,s!==l&&(s=l,P(s.object))}function T(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:E,reset:k,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:m,releaseStatesOfObject:p,releaseStatesOfProgram:a,initAttributes:B,enableAttribute:f,disableUnusedAttributes:S}}function Rc(e,n,t){let i;function l(x){i=x}function s(x,P){e.drawArrays(i,x,P),t.update(P,i,1)}function d(x,P,y){y!==0&&(e.drawArraysInstanced(i,x,P,y),t.update(P,i,y))}function E(x,P,y){if(y===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,x,0,P,0,y);let g=0;for(let M=0;M<y;M++)g+=P[M];t.update(g,i,1)}this.setMode=l,this.render=s,this.renderInstances=d,this.renderMultiDraw=E}function Ac(e,n,t,i){let l;function s(){if(l!==void 0)return l;if(n.has("EXT_texture_filter_anisotropic")===!0){const a=n.get("EXT_texture_filter_anisotropic");l=e.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(a){return!(a!==kt&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function E(a){const p=a===Ht&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(a!==yt&&a!==Bt&&!p&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function x(a){if(a==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";a="mediump"}return a==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let P=t.precision!==void 0?t.precision:"highp";const y=x(P);y!==P&&(ke("WebGLRenderer:",P,"not supported, using",y,"instead."),P=y);const I=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&I===!1;t.reversedDepthBuffer===!0&&I===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&I===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),B=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),N=e.getParameter(e.MAX_VARYING_VECTORS),A=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=e.getParameter(e.MAX_SAMPLES),m=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:x,textureFormatReadable:d,textureTypeReadable:E,precision:P,logarithmicDepthBuffer:g,reversedDepthBuffer:I,maxTextures:M,maxVertexTextures:R,maxTextureSize:B,maxCubemapSize:f,maxAttributes:c,maxVertexUniforms:S,maxVaryings:N,maxFragmentUniforms:A,maxSamples:L,samples:m}}function bc(e){const n=this;let t=null,i=0,l=!1,s=!1;const d=new wa,E=new Be,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(I,g){const M=I.length!==0||g||i!==0||l;return l=g,i=I.length,M},this.beginShadows=function(){s=!0,y(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(I,g){t=y(I,g,0)},this.setState=function(I,g,M){const R=I.clippingPlanes,B=I.clipIntersection,f=I.clipShadows,c=e.get(I);if(!l||R===null||R.length===0||s&&!f)s?y(null):P();else{const S=s?0:i,N=S*4;let A=c.clippingState||null;x.value=A,A=y(R,g,N,M);for(let L=0;L!==N;++L)A[L]=t[L];c.clippingState=A,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=S}};function P(){x.value!==t&&(x.value=t,x.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function y(I,g,M,R){const B=I!==null?I.length:0;let f=null;if(B!==0){if(f=x.value,R!==!0||f===null){const c=M+B*4,S=g.matrixWorldInverse;E.getNormalMatrix(S),(f===null||f.length<c)&&(f=new Float32Array(c));for(let N=0,A=M;N!==B;++N,A+=4)d.copy(I[N]).applyMatrix4(S,E),d.normal.toArray(f,A),f[A+3]=d.constant}x.value=f,x.needsUpdate=!0}return n.numPlanes=B,n.numIntersection=0,f}}const aa=256,Cc=3,Pc=20,tr=256,nr=16,Lc=3,Dc=new ye,wc=new tt;class Ln{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ja(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,l=100,s={}){const{size:d=256,position:E=Dc}=s,x=this._renderer;this._setSize(d);const P=this._allocateTarget(),y=this._getSourceTarget(!0);t>0&&(y.texture.mipmapsAutoUpdate=!1);const I=x.autoClear,g=x.autoClearColor,M=x.autoClearDepth,R=x.autoClearStencil,B=n.background;x.autoClear=!0,x.autoClearColor=!0,x.autoClearDepth=!0,x.autoClearStencil=!0,B===null&&(n.background=x.getClearColor(wc));const f=new jn(i,l,y);return f.position.copy(E),f.update(x,n),x.autoClear=I,x.autoClearColor=g,x.autoClearDepth=M,x.autoClearStencil=R,n.background=B,t>0&&(y.texture.mipmapsAutoUpdate=!0,this._blur(P,t)),this._applyPMREM(P),P}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(aa,qn(n))}_fromTexture(n,t){n.mapping===on||n.mapping===Zt?this._setSize(n.image.length===0?aa:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Pn(n,!1,!1),i=Math.log2(n)-Cc;for(let l=0;l<=i;l++)t.texture.mipmaps.push({width:n>>l,height:n>>l});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pn(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Uc(),this._integrationMaterial=Nc());const t=this._cubeSize,i=n.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/nr);for(let d=0;d<=i;d++){const E=Ln.lodToRoughness(d,i);if(d>i-Lc)s.roughness.value=E,this._cubeMapGenerator.render(n,d,this._integrationMaterial);else{const x=E>0?Math.log2(t)+.5*Math.log2(6/(tr*Math.pow(E,4)))+.5:0;l.roughness.value=E,l.lodBias.value=x,this._cubeMapGenerator.render(n,d,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Ic());const i=this._blurMaterial,l=i.uniforms,s=this._sourceTarget;l.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,l.envMap.value=s.texture,this._cubeMapGenerator.render(n,0,i),l.envMap.value=n.texture,this._cubeMapGenerator.render(s,0,i)}}function Uc(){return sn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tr}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nc(){return sn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nr}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ic(){return sn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function yc(e){let n=new WeakMap,t=new WeakMap,i=null;function l(g,M=!1){return g==null?null:M?d(g):s(g)}function s(g){if(g&&g.isTexture){const M=g.mapping;if(M===Rn||M===An)if(n.has(g)){const R=n.get(g).texture;return E(R,g.mapping)}else{const R=g.image;if(R&&R.height>0){const B=new Qn(R.height);return B.fromEquirectangularTexture(e,g),n.set(g,B),g.addEventListener("dispose",P),E(B.texture,g.mapping)}else return null}}return g}function d(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const M=g.mapping,R=M===Rn||M===An,B=M===on||M===Zt;if(R||B){let f=t.get(g);const c=f!==void 0?f.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==c)return i===null&&(i=new Ln(e)),f=R?i.fromEquirectangular(g,f):i.fromCubemap(g,f),f.texture.pmremVersion=g.pmremVersion,t.set(g,f),f.texture;if(f!==void 0)return f.texture;{const S=g.image;return R&&S&&S.height>0||B&&S&&x(S)?(i===null&&(i=new Ln(e)),f=R?i.fromEquirectangular(g):i.fromCubemap(g),f.texture.pmremVersion=g.pmremVersion,t.set(g,f),g.addEventListener("dispose",y),f.texture):null}}}return g}function E(g,M){return M===Rn?g.mapping=on:M===An&&(g.mapping=Zt),g}function x(g){let M=0;const R=6;for(let B=0;B<R;B++)g[B]!==void 0&&M++;return M===R}function P(g){const M=g.target;M.removeEventListener("dispose",P);const R=n.get(M);R!==void 0&&(n.delete(M),R.dispose())}function y(g){const M=g.target;M.removeEventListener("dispose",y);const R=t.get(M);R!==void 0&&(t.delete(M),R.dispose())}function I(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:l,dispose:I}}function Oc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const l=e.getExtension(i);return n[i]=l,l}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const l=t(i);return l===null&&Da("WebGLRenderer: "+i+" extension not supported."),l}}}function Fc(e,n,t,i){const l={},s=new WeakMap,d=new FinalizationRegistry(R=>delete l[R]);function E(R){x(R.target)}function x(R){R.index!==null&&n.remove(R.index);for(const f in R.attributes)n.remove(R.attributes[f]);R.removeEventListener("dispose",E),delete l[R.id],d.unregister(R);const B=s.get(R);B&&(n.remove(B),s.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,t.memory.geometries--}function P(R,B){return l[B.id]!==void 0||(B.addEventListener("dispose",E),l[B.id]=new WeakRef(B),d.register(B,B.id,B),t.memory.geometries++),B}function y(R){const B=R.attributes;for(const f in B)n.update(B[f],e.ARRAY_BUFFER)}function I(R){const B=R.index,f=R.attributes.position;let c=0;if(f===void 0)return;const S=B!==null?B.count:f.count-1,N=f.count>=65535?xo:To,A=new N(Math.ceil(S/3)*6,1),L=A.array;if(B!==null){const a=B.array;c=B.version;for(let p=0,k=0;p<S;p+=3){const T=a[p+0],O=a[p+1],Y=a[p+2];L[k++]=T,L[k++]=O,L[k++]=O,L[k++]=Y,L[k++]=Y,L[k++]=T}}else{c=f.version;for(let a=0,p=0;a<S;a+=3){const k=a+0,T=a+1,O=a+2;L[p++]=k,L[p++]=T,L[p++]=T,L[p++]=O,L[p++]=O,L[p++]=k}}A.version=c;const m=s.get(R);m&&n.remove(m),s.set(R,A)}function g(R){const B=s.get(R);if(B){const f=R.index;f!==null&&B.version<f.version&&I(R)}else I(R);return s.get(R)}function M(){for(const R in l){const B=l[R].deref();B!==void 0&&x(B)}}return{get:P,update:y,getWireframeAttribute:g,dispose:M}}function Bc(e,n,t){let i;function l(I){i=I}let s,d;function E(I){s=I.type,d=I.bytesPerElement}function x(I,g){e.drawElements(i,g,s,I*d),t.update(g,i,1)}function P(I,g,M){M!==0&&(e.drawElementsInstanced(i,g,s,I*d,M),t.update(g,i,M))}function y(I,g,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,I,0,M);let B=0;for(let f=0;f<M;f++)B+=g[f];t.update(B,i,1)}this.setMode=l,this.setIndex=E,this.render=x,this.renderInstances=P,this.renderMultiDraw=y}function Gc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,d,E){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=E*(s/3);break;case e.LINES:t.lines+=E*(s/2);break;case e.LINE_STRIP:t.lines+=E*(s-1);break;case e.LINE_LOOP:t.lines+=E*s;break;case e.POINTS:t.points+=E*s;break;default:et("WebGLInfo: Unknown draw mode:",d);break}}function l(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:l,update:i}}function Hc(e,n,t){const i=new WeakMap,l=new Et;function s(d,E,x){const P=d.morphTargetInfluences,y=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,I=y!==void 0?y.length:0;let g=i.get(E);if(g===void 0||g.count!==I){let k=function(){a.dispose(),i.delete(E),E.removeEventListener("dispose",k)};g!==void 0&&g.texture.dispose();const M=E.morphAttributes.position!==void 0,R=E.morphAttributes.normal!==void 0,B=E.morphAttributes.color!==void 0,f=E.morphAttributes.position||[],c=E.morphAttributes.normal||[],S=E.morphAttributes.color||[];let N=0;M===!0&&(N=1),R===!0&&(N=2),B===!0&&(N=3);let A=E.attributes.position.count*N,L=1;A>n.maxTextureSize&&(L=Math.ceil(A/n.maxTextureSize),A=n.maxTextureSize);const m=new Float32Array(A*L*4*I),a=new Wa(m,A,L,I);a.type=Bt,a.needsUpdate=!0;const p=N*4;for(let T=0;T<I;T++){const O=f[T],Y=c[T],D=S[T],W=A*L*4*T;for(let Q=0;Q<O.count;Q++){const j=Q*p;M===!0&&(l.fromBufferAttribute(O,Q),m[W+j+0]=l.x,m[W+j+1]=l.y,m[W+j+2]=l.z,m[W+j+3]=0),R===!0&&(l.fromBufferAttribute(Y,Q),m[W+j+4]=l.x,m[W+j+5]=l.y,m[W+j+6]=l.z,m[W+j+7]=0),B===!0&&(l.fromBufferAttribute(D,Q),m[W+j+8]=l.x,m[W+j+9]=l.y,m[W+j+10]=l.z,m[W+j+11]=D.itemSize===4?l.w:1)}}g={count:I,texture:a,size:new Ze(A,L)},i.set(E,g),E.addEventListener("dispose",k)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)x.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let M=0;for(let B=0;B<P.length;B++)M+=P[B];const R=E.morphTargetsRelative?1:1-M;x.getUniforms().setValue(e,"morphTargetBaseInfluence",R),x.getUniforms().setValue(e,"morphTargetInfluences",P)}x.getUniforms().setValue(e,"morphTargetsTexture",g.texture,t),x.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:s}}function Vc(e,n,t,i,l){let s=new WeakMap;function d(P){const y=l.render.frame,I=P.geometry,g=n.get(P,I);if(s.get(g)!==y&&(n.update(g),s.set(g,y)),P.isInstancedMesh&&(P.hasEventListener("dispose",x)===!1&&P.addEventListener("dispose",x),s.get(P)!==y&&(t.update(P.instanceMatrix,e.ARRAY_BUFFER),P.instanceColor!==null&&t.update(P.instanceColor,e.ARRAY_BUFFER),s.set(P,y))),P.isSkinnedMesh){const M=P.skeleton;s.get(M)!==y&&(M.update(),s.set(M,y))}return g}function E(){s=new WeakMap}function x(P){const y=P.target;y.removeEventListener("dispose",x),i.releaseStatesOfObject(y),t.remove(y.instanceMatrix),y.instanceColor!==null&&t.remove(y.instanceColor)}return{update:d,dispose:E}}const Wc={[$a]:"LINEAR_TONE_MAPPING",[Za]:"REINHARD_TONE_MAPPING",[qa]:"CINEON_TONE_MAPPING",[Ka]:"ACES_FILMIC_TONE_MAPPING",[Ya]:"AGX_TONE_MAPPING",[Xa]:"NEUTRAL_TONE_MAPPING",[za]:"CUSTOM_TONE_MAPPING"};function kc(e,n,t,i,l,s){const d=new Ot(n,t,{type:e,depthBuffer:l,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let E=null,x=null,P=null;const y=new Pa;y.setAttribute("position",new mi([-1,3,0,-1,-1,0,3,-1,0],3)),y.setAttribute("uv",new mi([0,2,0,0,2,0],2));const I=new $r({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new Kt(y,I),M=new jr(-1,1,1,-1,0,1);let R=null,B=null,f=!1,c,S=null,N=[],A=!1,L=performance.now();this.setSize=function(m,a){d.setSize(m,a),E!==null&&E.setSize(m,a),x!==null&&x.setSize(m,a);for(let p=0;p<N.length;p++){const k=N[p];k.setSize&&k.setSize(m,a)}},this.setEffects=function(m){N=m,A=N.length>0&&N[0].isRenderPass===!0;const a=d.width,p=d.height;N.length>0&&E===null&&(E=new Ot(a,p,{type:Ht,depthBuffer:!1,stencilBuffer:!1}),x=new Ot(a,p,{type:Ht,depthBuffer:!1,stencilBuffer:!1}));const k=l===!0&&N.some(T=>T.needsDepthTexture===!0);k!==(d.depthTexture!==null)&&(k===!0&&P===null&&(P=new _n(a,p),s===!0&&(P.format=Wt,P.type=rn)),d.dispose(),d.depthTexture=k?P:null,d.resolveDepthBuffer=k,d.storeMultisampledDepthBuffer=k);for(let T=0;T<N.length;T++){const O=N[T];O.setSize&&O.setSize(a,p),k&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(P)}},this.begin=function(m,a){if(f||m.toneMapping===Gt&&N.length===0)return!1;if(S=a,a!==null){const p=a.width,k=a.height;(d.width!==p||d.height!==k)&&this.setSize(p,k)}return A===!1&&m.setRenderTarget(d),c=m.toneMapping,m.toneMapping=Gt,!0},this.hasRenderPass=function(){return A},this.end=function(m){m.toneMapping=c,f=!0;const a=performance.now(),p=(a-L)/1e3;L=a;let k=d,T=E;for(let O=0;O<N.length;O++){const Y=N[O];Y.enabled!==!1&&(Y.render(m,T,k,p),Y.needsSwap!==!1&&(k=T,T=T===E?x:E))}if(R!==m.outputColorSpace||B!==m.toneMapping){R=m.outputColorSpace,B=m.toneMapping,I.defines={},nt.getTransfer(R)===Ye&&(I.defines.SRGB_TRANSFER="");const O=Wc[B];O&&(I.defines[O]=""),I.needsUpdate=!0}I.uniforms.tDiffuse.value=k.texture,m.setRenderTarget(S),m.render(g,M),S=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){d.dispose(),E!==null&&E.dispose(),x!==null&&x.dispose(),P!==null&&P.dispose(),y.dispose(),I.dispose()}}const ir=new Do,ar=new _n(1,1),rr=new La(1),or=new Wa,sr=new Lo,lr=new Ga,ra=[],oa=[],sa=new Float32Array(16),la=new Float32Array(9),ca=new Float32Array(4);function ln(e,n,t){const i=e[0];if(i<=0||i>0)return e;const l=n*t;let s=ra[l];if(s===void 0&&(s=new Float32Array(l),ra[l]=s),n!==0){i.toArray(s,0);for(let d=1,E=0;d!==n;++d)E+=t,e[d].toArray(s,E)}return s}function ct(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ft(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Dn(e,n){let t=oa[n];t===void 0&&(t=new Int32Array(n),oa[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function zc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Xc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2fv(this.addr,n),ft(t,n)}}function Yc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ct(t,n))return;e.uniform3fv(this.addr,n),ft(t,n)}}function Kc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4fv(this.addr,n),ft(t,n)}}function qc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;ca.set(i),e.uniformMatrix2fv(this.addr,!1,ca),ft(t,i)}}function Zc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;la.set(i),e.uniformMatrix3fv(this.addr,!1,la),ft(t,i)}}function $c(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ct(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ft(t,n)}else{if(ct(t,i))return;sa.set(i),e.uniformMatrix4fv(this.addr,!1,sa),ft(t,i)}}function jc(e,n){const t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2iv(this.addr,n),ft(t,n)}}function Jc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3iv(this.addr,n),ft(t,n)}}function ef(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4iv(this.addr,n),ft(t,n)}}function tf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function nf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ct(t,n))return;e.uniform2uiv(this.addr,n),ft(t,n)}}function af(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ct(t,n))return;e.uniform3uiv(this.addr,n),ft(t,n)}}function rf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ct(t,n))return;e.uniform4uiv(this.addr,n),ft(t,n)}}function wn(e){return e.version===0&&(e.compareFunction=Ca,e.needsUpdate=!0),e}function of(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_2D_SHADOW?s=wn(ar):s=ir,t.setTexture2D(n||s,l)}function sf(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture3D(n||sr,l)}function lf(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=wn(rr):s=lr,t.setTextureCube(n||s,l)}function cf(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture2DArray(n||or,l)}function ff(e){switch(e){case 5126:return zc;case 35664:return Xc;case 35665:return Yc;case 35666:return Kc;case 35674:return qc;case 35675:return Zc;case 35676:return $c;case 5124:case 35670:return jc;case 35667:case 35671:return Qc;case 35668:case 35672:return Jc;case 35669:case 35673:return ef;case 5125:return tf;case 36294:return nf;case 36295:return af;case 36296:return rf;case 35678:case 36198:case 36298:case 36306:case 35682:return of;case 35679:case 36299:case 36307:return sf;case 35680:case 36300:case 36308:case 36293:return lf;case 36289:case 36303:case 36311:case 36292:return cf}}function df(e,n){e.uniform1fv(this.addr,n)}function uf(e,n){const t=ln(n,this.size,2);e.uniform2fv(this.addr,t)}function pf(e,n){const t=ln(n,this.size,3);e.uniform3fv(this.addr,t)}function hf(e,n){const t=ln(n,this.size,4);e.uniform4fv(this.addr,t)}function mf(e,n){const t=ln(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function _f(e,n){const t=ln(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function gf(e,n){const t=ln(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function vf(e,n){e.uniform1iv(this.addr,n)}function Sf(e,n){e.uniform2iv(this.addr,n)}function Ef(e,n){e.uniform3iv(this.addr,n)}function Mf(e,n){e.uniform4iv(this.addr,n)}function xf(e,n){e.uniform1uiv(this.addr,n)}function Tf(e,n){e.uniform2uiv(this.addr,n)}function Rf(e,n){e.uniform3uiv(this.addr,n)}function Af(e,n){e.uniform4uiv(this.addr,n)}function bf(e,n,t){const i=this.cache,l=n.length,s=Dn(t,l);ct(i,s)||(e.uniform1iv(this.addr,s),ft(i,s));let d;this.type===e.SAMPLER_2D_SHADOW?d=wn(ar):d=ir;for(let E=0;E!==l;++E)t.setTexture2D(n[E]||d,s[E])}function Cf(e,n,t){const i=this.cache,l=n.length,s=Dn(t,l);ct(i,s)||(e.uniform1iv(this.addr,s),ft(i,s));for(let d=0;d!==l;++d)t.setTexture3D(n[d]||sr,s[d])}function Pf(e,n,t){const i=this.cache,l=n.length,s=Dn(t,l);ct(i,s)||(e.uniform1iv(this.addr,s),ft(i,s));let d;this.type===e.SAMPLER_CUBE_SHADOW?d=wn(rr):d=lr;for(let E=0;E!==l;++E)t.setTextureCube(n[E]||d,s[E])}function Lf(e,n,t){const i=this.cache,l=n.length,s=Dn(t,l);ct(i,s)||(e.uniform1iv(this.addr,s),ft(i,s));for(let d=0;d!==l;++d)t.setTexture2DArray(n[d]||or,s[d])}function Df(e){switch(e){case 5126:return df;case 35664:return uf;case 35665:return pf;case 35666:return hf;case 35674:return mf;case 35675:return _f;case 35676:return gf;case 5124:case 35670:return vf;case 35667:case 35671:return Sf;case 35668:case 35672:return Ef;case 35669:case 35673:return Mf;case 5125:return xf;case 36294:return Tf;case 36295:return Rf;case 36296:return Af;case 35678:case 36198:case 36298:case 36306:case 35682:return bf;case 35679:case 36299:case 36307:return Cf;case 35680:case 36300:case 36308:case 36293:return Pf;case 36289:case 36303:case 36311:case 36292:return Lf}}class wf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ff(t.type)}}class Uf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Df(t.type)}}class Nf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const l=this.seq;for(let s=0,d=l.length;s!==d;++s){const E=l[s];E.setValue(n,t[E.id],i)}}}const Vn=/(\w+)(\])?(\[|\.)?/g;function fa(e,n){e.seq.push(n),e.map[n.id]=n}function If(e,n,t){const i=e.name,l=i.length;for(Vn.lastIndex=0;;){const s=Vn.exec(i),d=Vn.lastIndex;let E=s[1];const x=s[2]==="]",P=s[3];if(x&&(E=E|0),P===void 0||P==="["&&d+2===l){fa(t,P===void 0?new wf(E,e,n):new Uf(E,e,n));break}else{let I=t.map[E];I===void 0&&(I=new Nf(E),fa(t,I)),t=I}}}class bn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){const E=n.getActiveUniform(t,d),x=n.getUniformLocation(t,E.name);If(E,x,this)}const l=[],s=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?l.push(d):s.push(d);l.length>0&&(this.seq=l.concat(s))}setValue(n,t,i,l){const s=this.map[t];s!==void 0&&s.setValue(n,i,l)}setOptional(n,t,i){const l=t[i];l!==void 0&&this.setValue(n,i,l)}static upload(n,t,i,l){for(let s=0,d=t.length;s!==d;++s){const E=t[s],x=i[E.id];x.needsUpdate!==!1&&E.setValue(n,x.value,l)}}static seqWithValue(n,t){const i=[];for(let l=0,s=n.length;l!==s;++l){const d=n[l];d.id in t&&i.push(d)}return i}}function da(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const yf=37297;let Of=0;function Ff(e,n){const t=e.split(`
`),i=[],l=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let d=l;d<s;d++){const E=d+1;i.push(`${E===n?">":" "} ${E}: ${t[d]}`)}return i.join(`
`)}const ua=new Be;function Bf(e){nt._getMatrix(ua,nt.workingColorSpace,e);const n=`mat3( ${ua.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(e)){case ka:return[n,"LinearTransferOETF"];case Ye:return[n,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function pa(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const d=/ERROR: 0:(\d+)/.exec(s);if(d){const E=parseInt(d[1]);return t.toUpperCase()+`

`+s+`

`+Ff(e.getShaderSource(n),E)}else return s}function Gf(e,n){const t=Bf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Hf={[$a]:"Linear",[Za]:"Reinhard",[qa]:"Cineon",[Ka]:"ACESFilmic",[Ya]:"AgX",[Xa]:"Neutral",[za]:"Custom"};function Vf(e,n){const t=Hf[n];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const En=new ye;function Wf(){nt.getLuminanceCoefficients(En);const e=En.x.toFixed(4),n=En.y.toFixed(4),t=En.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pn).join(`
`)}function zf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Xf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let l=0;l<i;l++){const s=e.getActiveAttrib(n,l),d=s.name;let E=1;s.type===e.FLOAT_MAT2&&(E=2),s.type===e.FLOAT_MAT3&&(E=3),s.type===e.FLOAT_MAT4&&(E=4),t[d]={type:s.type,location:e.getAttribLocation(n,d),locationSize:E}}return t}function pn(e){return e!==""}function ha(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function ma(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Yf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zn(e){return e.replace(Yf,Kf)}function Kf(e,n){const t=Ue[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Zn(t)}const qf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _a(e){return e.replace(qf,Zf)}function Zf(e,n,t,i){let l="";for(let s=parseInt(n);s<parseInt(t);s++)l+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return l}function ga(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const $f={[xn]:"SHADOWMAP_TYPE_PCF",[un]:"SHADOWMAP_TYPE_VSM"};function jf(e){return $f[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Qf={[Zt]:"ENVMAP_MODE_REFRACTION"};function Jf(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Qf[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ed={[Po]:"ENVMAP_BLENDING_MULTIPLY",[Co]:"ENVMAP_BLENDING_MIX",[bo]:"ENVMAP_BLENDING_ADD"};function td(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":ed[e.combine]||"ENVMAP_BLENDING_NONE"}function nd(e,n,t,i){const l=e.getContext(),s=t.defines;let d=t.vertexShader,E=t.fragmentShader;const x=jf(t),P=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",y=Jf(t),I=td(t),g=kf(t),M=zf(s),R=l.createProgram();let B,f,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(B=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(pn).join(`
`),B.length>0&&(B+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(pn).join(`
`),f.length>0&&(f+=`
`)):(B=[ga(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+y:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pn).join(`
`),f=[ga(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+P:"",t.envMap?"#define "+y:"",t.envMap?"#define "+I:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gt?"#define TONE_MAPPING":"",t.toneMapping!==Gt?Ue.tonemapping_pars_fragment:"",t.toneMapping!==Gt?Vf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Gf("linearToOutputTexel",t.outputColorSpace),Wf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pn).join(`
`)),d=Zn(d),d=ha(d,t),d=ma(d,t),E=Zn(E),E=ha(E,t),E=ma(E,t),d=_a(d),E=_a(E),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,B=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+B,f=["#define varying in",t.glslVersion===Qi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=c+B+d,N=c+f+E,A=da(l,l.VERTEX_SHADER,S),L=da(l,l.FRAGMENT_SHADER,N);l.attachShader(R,A),l.attachShader(R,L),t.index0AttributeName!==void 0?l.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function m(T){if(e.debug.checkShaderErrors){const O=l.getProgramInfoLog(R)||"",Y=l.getShaderInfoLog(A)||"",D=l.getShaderInfoLog(L)||"",W=O.trim(),Q=Y.trim(),j=D.trim();let G=!0,J=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(l,R,A,L);else{const K=pa(l,A,"vertex"),te=pa(l,L,"fragment");et("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+W+`
`+K+`
`+te)}else W!==""?ke("WebGLProgram: Program Info Log:",W):(Q===""||j==="")&&(J=!1);J&&(T.diagnostics={runnable:G,programLog:W,vertexShader:{log:Q,prefix:B},fragmentShader:{log:j,prefix:f}})}l.deleteShader(A),l.deleteShader(L),a=new bn(l,R),p=Xf(l,R)}let a;this.getUniforms=function(){return a===void 0&&m(this),a};let p;this.getAttributes=function(){return p===void 0&&m(this),p};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=l.getProgramParameter(R,yf)),k},this.destroy=function(){i.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Of++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=A,this.fragmentShader=L,this}let id=0;class ad{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const l=this._getShaderCacheForMaterial(n);return l.has(t)===!1&&(l.add(t),t.usedTimes++),l.has(i)===!1&&(l.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new rd(n),t.set(n,i)),i}}class rd{constructor(n){this.id=id++,this.code=n,this.usedTimes=0}}function od(e){return e===nn||e===Yn||e===Kn}function sd(e,n,t,i,l,s){const d=new Ro,E=new ad,x=new Set,P=[],y=new Map,I=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(a){return x.add(a),a===0?"uv":`uv${a}`}function R(a,p,k,T,O,Y){const D=T.fog,W=O.geometry,Q=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?T.environment:null,j=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,G=n.get(a.envMap||Q,j),J=g[a.type];let K=i.precision;a.precision!==null&&(K=i.getMaxPrecision(a.precision),K!==a.precision&&ke("WebGLProgram.getParameters:",a.precision,"not supported, using",K,"instead."));const te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=te!==void 0?te.length:0;let xe=0;W.morphAttributes.position!==void 0&&(xe=1),W.morphAttributes.normal!==void 0&&(xe=2),W.morphAttributes.color!==void 0&&(xe=3);let We,X,pe,ve;if(J){const fe=It[J];We=fe.vertexShader,X=fe.fragmentShader}else{We=a.vertexShader,X=a.fragmentShader;const fe=E.getVertexShaderStage(a),we=E.getFragmentShaderStage(a);E.update(a,fe,we),pe=fe.id,ve=we.id}const be=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Ie=O.isInstancedMesh===!0,gt=O.isBatchedMesh===!0,Pe=!!a.map,Ke=!!a.matcap,$e=!!G,Oe=$e&&G.isPMREMTexture===!0,ut=!!a.aoMap,it=!!a.lightMap,Tt=!!a.bumpMap&&a.wireframe===!1,je=!!a.normalMap,Pt=!!a.displacementMap,pt=!!a.emissiveMap,Mt=!!a.metalnessMap,Rt=!!a.roughnessMap,At=a.anisotropy>0,v=a.clearcoat>0,bt=a.diffuseRoughness>0,Qe=a.dispersion>0,Je=a.retroreflectivity>0,ae=a.iridescence>0,ot=a.sheen>0,Re=a.transmission>0,Le=At&&!!a.anisotropyMap,u=v&&!!a.clearcoatMap,r=v&&!!a.clearcoatNormalMap,b=v&&!!a.clearcoatRoughnessMap,q=bt&&!!a.diffuseRoughnessMap,z=ae&&!!a.iridescenceMap,ne=ae&&!!a.iridescenceThicknessMap,re=ot&&!!a.sheenColorMap,H=ot&&!!a.sheenRoughnessMap,V=!!a.specularMap,ie=!!a.specularColorMap,me=!!a.specularIntensityMap,h=Re&&!!a.transmissionMap,F=Re&&!!a.thicknessMap,Z=!!a.gradientMap,ee=!!a.alphaMap,le=a.alphaTest>0,ce=!!a.alphaHash,Ae=!!a.extensions;let $=Gt;a.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&($=e.toneMapping);const De=Oe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ee={shaderID:J,shaderType:a.type,shaderName:a.name,vertexShader:We,fragmentShader:X,defines:a.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:K,batching:gt,batchingColor:gt&&O._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&O.instanceColor!==null,instancingMorph:Ie&&O.morphTexture!==null,outputColorSpace:be===null?e.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:Pe,matcap:Ke,envMap:$e,envMapMode:$e&&G.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?De.length-1:null,envMapSize:Oe?De[0].width:null,aoMap:ut,lightMap:it,bumpMap:Tt,normalMap:je,displacementMap:Pt,emissiveMap:pt,normalMapObjectSpace:je&&a.normalMapType===ho,normalMapTangentSpace:je&&a.normalMapType===Ei,packedNormalMap:je&&a.normalMapType===Ei&&od(a.normalMap.format),metalnessMap:Mt,roughnessMap:Rt,anisotropy:At,anisotropyMap:Le,clearcoat:v,clearcoatMap:u,clearcoatNormalMap:r,clearcoatRoughnessMap:b,diffuseRoughness:bt,diffuseRoughnessMap:q,dispersion:Qe,retroreflection:Je,iridescence:ae,iridescenceMap:z,iridescenceThicknessMap:ne,sheen:ot,sheenColorMap:re,sheenRoughnessMap:H,specularMap:V,specularColorMap:ie,specularIntensityMap:me,transmission:Re,transmissionMap:h,thicknessMap:F,gradientMap:Z,opaque:a.transparent===!1&&a.blending===Tn&&a.alphaToCoverage===!1,alphaMap:ee,alphaTest:le,alphaHash:ce,combine:a.combine,mapUv:Pe&&M(a.map.channel),aoMapUv:ut&&M(a.aoMap.channel),lightMapUv:it&&M(a.lightMap.channel),bumpMapUv:Tt&&M(a.bumpMap.channel),normalMapUv:je&&M(a.normalMap.channel),displacementMapUv:Pt&&M(a.displacementMap.channel),emissiveMapUv:pt&&M(a.emissiveMap.channel),metalnessMapUv:Mt&&M(a.metalnessMap.channel),roughnessMapUv:Rt&&M(a.roughnessMap.channel),anisotropyMapUv:Le&&M(a.anisotropyMap.channel),clearcoatMapUv:u&&M(a.clearcoatMap.channel),clearcoatNormalMapUv:r&&M(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&M(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&M(a.diffuseRoughnessMap.channel),iridescenceMapUv:z&&M(a.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&M(a.iridescenceThicknessMap.channel),sheenColorMapUv:re&&M(a.sheenColorMap.channel),sheenRoughnessMapUv:H&&M(a.sheenRoughnessMap.channel),specularMapUv:V&&M(a.specularMap.channel),specularColorMapUv:ie&&M(a.specularColorMap.channel),specularIntensityMapUv:me&&M(a.specularIntensityMap.channel),transmissionMapUv:h&&M(a.transmissionMap.channel),thicknessMapUv:F&&M(a.thicknessMap.channel),alphaMapUv:ee&&M(a.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(je||At),vertexNormals:!!W.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(Pe||ee),fog:!!D,useFog:a.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||W.attributes.normal===void 0&&je===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:I,reversedDepthBuffer:he,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:xe,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(fe=>fe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&k.length>0,shadowMapType:e.shadowMap.type,toneMapping:$,decodeVideoTexture:Pe&&a.map.isVideoTexture===!0&&nt.getTransfer(a.map.colorSpace)===Ye,decodeVideoTextureEmissive:pt&&a.emissiveMap.isVideoTexture===!0&&nt.getTransfer(a.emissiveMap.colorSpace)===Ye,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===Ft,flipSided:a.side===xt,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ae&&a.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&a.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:a.customProgramCacheKey()};return Ee.vertexUv1s=x.has(1),Ee.vertexUv2s=x.has(2),Ee.vertexUv3s=x.has(3),x.clear(),Ee}function B(a){const p=[];if(a.shaderID?p.push(a.shaderID):(p.push(a.customVertexShaderID),p.push(a.customFragmentShaderID)),a.defines!==void 0)for(const k in a.defines)p.push(k),p.push(a.defines[k]);return a.isRawShaderMaterial===!1&&(f(p,a),c(p,a)),p.push(a.customProgramCacheKey),p.join()}function f(a,p){a.push(p.precision),a.push(p.outputColorSpace),a.push(p.envMapMode),a.push(p.envMapPMREM),a.push(p.envMapMaxLod),a.push(p.envMapSize),a.push(p.mapUv),a.push(p.alphaMapUv),a.push(p.lightMapUv),a.push(p.aoMapUv),a.push(p.bumpMapUv),a.push(p.normalMapUv),a.push(p.displacementMapUv),a.push(p.emissiveMapUv),a.push(p.metalnessMapUv),a.push(p.roughnessMapUv),a.push(p.anisotropyMapUv),a.push(p.clearcoatMapUv),a.push(p.clearcoatNormalMapUv),a.push(p.clearcoatRoughnessMapUv),a.push(p.diffuseRoughnessMapUv),a.push(p.iridescenceMapUv),a.push(p.iridescenceThicknessMapUv),a.push(p.sheenColorMapUv),a.push(p.sheenRoughnessMapUv),a.push(p.specularMapUv),a.push(p.specularColorMapUv),a.push(p.specularIntensityMapUv),a.push(p.transmissionMapUv),a.push(p.thicknessMapUv),a.push(p.combine),a.push(p.fogExp2),a.push(p.sizeAttenuation),a.push(p.morphTargetsCount),a.push(p.numSunLights),a.push(p.numDirLights),a.push(p.numPointLights),a.push(p.numSpotLights),a.push(p.numSpotLightMaps),a.push(p.numHemiLights),a.push(p.numRectAreaLights),a.push(p.numSunLightShadows),a.push(p.numDirLightShadows),a.push(p.numPointLightShadows),a.push(p.numSpotLightShadows),a.push(p.numSpotLightShadowsWithMaps),a.push(p.numLightProbeGrids),a.push(p.shadowMapType),a.push(p.toneMapping),a.push(p.numClippingPlanes),a.push(p.numClipIntersection),a.push(p.depthPacking)}function c(a,p){d.disableAll(),p.instancing&&d.enable(0),p.instancingColor&&d.enable(1),p.instancingMorph&&d.enable(2),p.matcap&&d.enable(3),p.envMap&&d.enable(4),p.normalMapObjectSpace&&d.enable(5),p.normalMapTangentSpace&&d.enable(6),p.clearcoat&&d.enable(7),p.iridescence&&d.enable(8),p.alphaTest&&d.enable(9),p.vertexColors&&d.enable(10),p.vertexAlphas&&d.enable(11),p.vertexUv1s&&d.enable(12),p.vertexUv2s&&d.enable(13),p.vertexUv3s&&d.enable(14),p.vertexTangents&&d.enable(15),p.anisotropy&&d.enable(16),p.alphaHash&&d.enable(17),p.batching&&d.enable(18),p.dispersion&&d.enable(19),p.retroreflection&&d.enable(24),p.diffuseRoughness&&d.enable(25),p.batchingColor&&d.enable(20),p.gradientMap&&d.enable(21),p.packedNormalMap&&d.enable(22),p.vertexNormals&&d.enable(23),a.push(d.mask),d.disableAll(),p.fog&&d.enable(0),p.useFog&&d.enable(1),p.flatShading&&d.enable(2),p.logarithmicDepthBuffer&&d.enable(3),p.reversedDepthBuffer&&d.enable(4),p.skinning&&d.enable(5),p.morphTargets&&d.enable(6),p.morphNormals&&d.enable(7),p.morphColors&&d.enable(8),p.premultipliedAlpha&&d.enable(9),p.shadowMapEnabled&&d.enable(10),p.doubleSided&&d.enable(11),p.flipSided&&d.enable(12),p.useDepthPacking&&d.enable(13),p.dithering&&d.enable(14),p.transmission&&d.enable(15),p.sheen&&d.enable(16),p.opaque&&d.enable(17),p.pointsUvs&&d.enable(18),p.decodeVideoTexture&&d.enable(19),p.decodeVideoTextureEmissive&&d.enable(20),p.alphaToCoverage&&d.enable(21),p.numLightProbeGrids>0&&d.enable(22),p.hasPositionAttribute&&d.enable(23),a.push(d.mask)}function S(a){const p=g[a.type];let k;if(p){const T=It[p];k=po.clone(T.uniforms)}else k=a.uniforms;return k}function N(a,p){let k=y.get(p);return k!==void 0?++k.usedTimes:(k=new nd(e,p,a,l),P.push(k),y.set(p,k)),k}function A(a){if(--a.usedTimes===0){const p=P.indexOf(a);P[p]=P[P.length-1],P.pop(),y.delete(a.cacheKey),a.destroy()}}function L(a){E.remove(a)}function m(){E.dispose()}return{getParameters:R,getProgramCacheKey:B,getUniforms:S,acquireProgram:N,releaseProgram:A,releaseShaderCache:L,programs:P,dispose:m}}function ld(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let E=e.get(d);return E===void 0&&(E={},e.set(d,E)),E}function i(d){e.delete(d)}function l(d,E,x){e.get(d)[E]=x}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:l,dispose:s}}function cd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function va(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Sa(){const e=[];let n=0;const t=[],i=[],l=[];function s(){n=0,t.length=0,i.length=0,l.length=0}function d(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function E(g,M,R,B,f,c){let S=e[n];return S===void 0?(S={id:g.id,object:g,geometry:M,material:R,materialVariant:d(g),groupOrder:B,renderOrder:g.renderOrder,z:f,group:c},e[n]=S):(S.id=g.id,S.object=g,S.geometry=M,S.material=R,S.materialVariant=d(g),S.groupOrder=B,S.renderOrder=g.renderOrder,S.z=f,S.group=c),n++,S}function x(g,M,R,B,f,c,S){S.reversedDepth===!0&&(f=-f);const N=E(g,M,R,B,f,c);R.transmission>0?i.push(N):R.transparent===!0?l.push(N):t.push(N)}function P(g,M,R,B,f,c){const S=E(g,M,R,B,f,c);R.transmission>0?i.unshift(S):R.transparent===!0?l.unshift(S):t.unshift(S)}function y(g,M){t.length>1&&t.sort(g||cd),i.length>1&&i.sort(M||va),l.length>1&&l.sort(M||va)}function I(){for(let g=n,M=e.length;g<M;g++){const R=e[g];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:l,init:s,push:x,unshift:P,finish:I,sort:y}}function fd(){let e=new WeakMap;function n(i,l){const s=e.get(i);let d;return s===void 0?(d=new Sa,e.set(i,[d])):l>=s.length?(d=new Sa,s.push(d)):d=s[l],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function dd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ye,color:new tt};break;case"SpotLight":t={position:new ye,direction:new ye,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ye,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ye,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new ye,halfWidth:new ye,halfHeight:new ye};break}return e[n.id]=t,t}}}function ud(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let pd=0;function hd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function md(e){const n=new dd,t=ud(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new ye,s=new en,d=new en;function E(P){let y=0,I=0,g=0,M=0,R=0,B=0,f=0,c=0,S=0,N=0,A=0,L=0,m=0,a=0,p=0,k=0;P.sort(hd);for(let O=0,Y=P.length;O<Y;O++){const D=P[O],W=D.color,Q=D.intensity,j=D.distance;let G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===nn?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)y+=W.r*Q,I+=W.g*Q,g+=W.b*Q;else if(D.isSunLight){const J=n.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,te=t.get(D);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[R]=te,i.sunShadowMap[R]=G;const Me=K.getViewportCount();for(let xe=0;xe<Me;xe++)i.sunShadowMatrix[B+xe]=K.getMatrix(xe),i.sunShadowCascade[B+xe]=K._cascadeData[xe];B+=Me,R++}i.sun[M]=J,M++}else if(D.isDirectionalLight){const J=n.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,te=t.get(D);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.directionalShadow[f]=te,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=D.shadow.matrix,L++}i.directional[f]=J,f++}else if(D.isSpotLight){const J=n.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(W).multiplyScalar(Q),J.distance=j,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,i.spot[S]=J;const K=D.shadow;if(D.map&&(i.spotLightMap[p]=D.map,p++,K.updateMatrices(D),D.castShadow&&k++),i.spotLightMatrix[S]=K.matrix,D.castShadow){const te=t.get(D);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.spotShadow[S]=te,i.spotShadowMap[S]=G,a++}S++}else if(D.isRectAreaLight){const J=n.get(D);J.color.copy(W).multiplyScalar(Q),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),i.rectArea[N]=J,N++}else if(D.isPointLight){const J=n.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){const K=D.shadow,te=t.get(D);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,i.pointShadow[c]=te,i.pointShadowMap[c]=G,i.pointShadowMatrix[c]=D.shadow.matrix,m++}i.point[c]=J,c++}else if(D.isHemisphereLight){const J=n.get(D);J.skyColor.copy(D.color).multiplyScalar(Q),J.groundColor.copy(D.groundColor).multiplyScalar(Q),i.hemi[A]=J,A++}}N>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=y,i.ambient[1]=I,i.ambient[2]=g;const T=i.hash;(T.sunLength!==M||T.directionalLength!==f||T.pointLength!==c||T.spotLength!==S||T.rectAreaLength!==N||T.hemiLength!==A||T.numSunShadows!==R||T.numDirectionalShadows!==L||T.numPointShadows!==m||T.numSpotShadows!==a||T.numSpotMaps!==p)&&(i.sun.length=M,i.directional.length=f,i.spot.length=S,i.rectArea.length=N,i.point.length=c,i.hemi.length=A,i.sunShadow.length=R,i.sunShadowMap.length=R,i.sunShadowMatrix.length=B,i.sunShadowCascade.length=B,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=m,i.pointShadowMap.length=m,i.pointShadowMatrix.length=m,i.spotShadow.length=a,i.spotShadowMap.length=a,i.spotLightMatrix.length=a+p-k,i.spotLightMap.length=p,i.numSpotLightShadowsWithMaps=k,T.sunLength=M,T.directionalLength=f,T.pointLength=c,T.spotLength=S,T.rectAreaLength=N,T.hemiLength=A,T.numSunShadows=R,T.numDirectionalShadows=L,T.numPointShadows=m,T.numSpotShadows=a,T.numSpotMaps=p,i.version=pd++)}function x(P,y){let I=0,g=0,M=0,R=0,B=0,f=0;const c=y.matrixWorldInverse;for(let S=0,N=P.length;S<N;S++){const A=P[S];if(A.isSunLight){const L=i.sun[I];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(c),I++}else if(A.isDirectionalLight){const L=i.directional[g];L.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(c),g++}else if(A.isSpotLight){const L=i.spot[R];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(c),L.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(c),R++}else if(A.isRectAreaLight){const L=i.rectArea[B];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(c),d.identity(),s.copy(A.matrixWorld),s.premultiply(c),d.extractRotation(s),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),L.halfWidth.applyMatrix4(d),L.halfHeight.applyMatrix4(d),B++}else if(A.isPointLight){const L=i.point[M];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(c),M++}else if(A.isHemisphereLight){const L=i.hemi[f];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(c),f++}}}return{setup:E,setupView:x,state:i}}function Ea(e){const n=new md(e),t=[],i=[],l=[];function s(I){y.camera=I,t.length=0,i.length=0,l.length=0}function d(I){I.isLightProbeGrid?l.push(I):t.push(I)}function E(I){i.push(I)}function x(){n.setup(t),l.sort((I,g)=>I.priority-g.priority||I.id-g.id)}function P(I){n.setupView(t,I)}const y={lightsArray:t,shadowsArray:i,lightProbeGridArray:l,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:y,setupLights:x,setupLightsView:P,pushLight:d,pushShadow:E}}function _d(e){let n=new WeakMap;function t(l,s=0){const d=n.get(l);let E;return d===void 0?(E=new Ea(e),n.set(l,[E])):s>=d.length?(E=new Ea(e),d.push(E)):E=d[s],E}function i(){n=new WeakMap}return{get:t,dispose:i}}const gd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Sd=[new ye(1,0,0),new ye(-1,0,0),new ye(0,1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1)],Ed=[new ye(0,-1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1),new ye(0,-1,0),new ye(0,-1,0)],Ma=new en,dn=new ye,Wn=new ye;function Md(e,n,t){let i=new Ra;const l=new Ze,s=new Ze,d=new Et,E=new Yr,x=new Kr,P={},y=t.maxTextureSize,I={[mn]:xt,[xt]:mn,[Ft]:Ft},g=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:gd,fragmentShader:vd}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const R=new Pa;R.setAttribute("position",new qr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const B=new Kt(R,g),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xn;let c=this.type;this.render=function(m,a,p){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||m.length===0)return;this.type===Zr&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xn);const k=e.getRenderTarget(),T=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),Y=e.state;Y.setBlending(Qt),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const D=c!==this.type;D&&a.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Q=>Q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Q=m.length;W<Q;W++){const j=m[W],G=j.shadow;if(G===void 0){ke("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const J=G.getFrameExtents();l.multiply(J),s.copy(G.mapSize),(l.x>y||l.y>y)&&(l.x>y&&(s.x=Math.floor(y/J.x),l.x=s.x*J.x,G.mapSize.x=s.x),l.y>y&&(s.y=Math.floor(y/J.y),l.y=s.y*J.y,G.mapSize.y=s.y));const K=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===un){if(j.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ot(l.x,l.y,{format:nn,type:Ht,minFilter:wt,magFilter:wt,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new _n(l.x,l.y,Bt),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=an,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct}else j.isPointLight?(G.map=new Qn(l.x),G.map.depthTexture=new La(l.x,qt)):(G.map=new Ot(l.x,l.y),G.map.depthTexture=new _n(l.x,l.y,qt)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=an,this.type===xn?(G.map.depthTexture.compareFunction=K?Aa:ba,G.map.depthTexture.minFilter=wt,G.map.depthTexture.magFilter=wt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==l.x||G.map.height!==l.y)&&G.map.setSize(l.x,l.y);const te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,p);const Me=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:p.layers;for(let xe=0;xe<te;xe++){const We=G.getCamera(xe);if(j.isPointLight){const X=G.camera,pe=G.matrix,ve=j.distance||X.far;ve!==X.far&&(X.far=ve,X.updateProjectionMatrix()),dn.setFromMatrixPosition(j.matrixWorld),X.position.copy(dn),Wn.copy(X.position),Wn.add(Sd[xe]),X.up.copy(Ed[xe]),X.lookAt(Wn),X.updateMatrixWorld(),pe.makeTranslation(-dn.x,-dn.y,-dn.z),Ma.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ma,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,xe),e.clear();else{xe===0&&(e.setRenderTarget(G.map),e.clear());const X=G.getViewport(xe);d.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),Y.viewport(d)}i=G.getFrustum(xe),A(a,p,We,j,Me,this.type)}G.isPointLightShadow!==!0&&this.type===un&&S(G,p),G.needsUpdate=!1}c=this.type,f.needsUpdate=!1,e.setRenderTarget(k,T,O)};function S(m,a){const p=n.update(B);g.defines.VSM_SAMPLES!==m.blurSamples&&(g.defines.VSM_SAMPLES=m.blurSamples,M.defines.VSM_SAMPLES=m.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),m.mapPass===null?m.mapPass=new Ot(l.x,l.y,{format:nn,type:Ht}):(m.mapPass.width!==m.map.width||m.mapPass.height!==m.map.height)&&m.mapPass.setSize(m.map.width,m.map.height),g.uniforms.shadow_pass.value=m.map.depthTexture,g.uniforms.resolution.value.set(m.map.width,m.map.height),g.uniforms.radius.value=m.radius,e.setRenderTarget(m.mapPass),e.clear(),e.renderBufferDirect(a,null,p,g,B,null),M.uniforms.shadow_pass.value=m.mapPass.texture,M.uniforms.resolution.value.set(m.map.width,m.map.height),M.uniforms.radius.value=m.radius,e.setRenderTarget(m.map),e.clear(),e.renderBufferDirect(a,null,p,M,B,null)}function N(m,a,p,k){let T=null;const O=p.isPointLight===!0?m.customDistanceMaterial:m.customDepthMaterial;if(O!==void 0)T=O;else if(T=p.isPointLight===!0?x:E,e.localClippingEnabled&&a.clipShadows===!0&&Array.isArray(a.clippingPlanes)&&a.clippingPlanes.length!==0||a.displacementMap&&a.displacementScale!==0||a.alphaMap&&a.alphaTest>0||a.map&&a.alphaTest>0||a.alphaToCoverage===!0){const Y=T.uuid,D=a.uuid;let W=P[Y];W===void 0&&(W={},P[Y]=W);let Q=W[D];Q===void 0&&(Q=T.clone(),W[D]=Q,a.addEventListener("dispose",L)),T=Q}if(T.visible=a.visible,T.wireframe=a.wireframe,k===un?T.side=a.shadowSide!==null?a.shadowSide:a.side:T.side=a.shadowSide!==null?a.shadowSide:I[a.side],T.alphaMap=a.alphaMap,T.alphaTest=a.alphaToCoverage===!0?.5:a.alphaTest,T.map=a.map,T.clipShadows=a.clipShadows,T.clippingPlanes=a.clippingPlanes,T.clipIntersection=a.clipIntersection,T.displacementMap=a.displacementMap,T.displacementScale=a.displacementScale,T.displacementBias=a.displacementBias,T.wireframeLinewidth=a.wireframeLinewidth,T.linewidth=a.linewidth,p.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const Y=e.properties.get(T);Y.light=p}return T}function A(m,a,p,k,T,O){if(m.visible===!1)return;if(m.layers.test(T)&&(m.isMesh||m.isLine||m.isPoints)&&(m.castShadow||m.receiveShadow&&O===un)&&(!m.frustumCulled||m.intersectsFrustum(i))){m.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,m.matrixWorld);const W=n.update(m),Q=m.material;if(Array.isArray(Q)){const j=W.groups;for(let G=0,J=j.length;G<J;G++){const K=j[G],te=Q[K.materialIndex];if(te&&te.visible){const Me=N(m,te,k,O);m.onBeforeShadow(e,m,a,p,W,Me,K),e.renderBufferDirect(p,null,W,Me,m,K),m.onAfterShadow(e,m,a,p,W,Me,K)}}}else if(Q.visible){const j=N(m,Q,k,O);m.onBeforeShadow(e,m,a,p,W,j,null),e.renderBufferDirect(p,null,W,j,m,null),m.onAfterShadow(e,m,a,p,W,j,null)}}const D=m.children;for(let W=0,Q=D.length;W<Q;W++)A(D[W],a,p,k,T,O)}function L(m){m.target.removeEventListener("dispose",L);for(const p in P){const k=P[p],T=m.target.uuid;T in k&&(k[T].dispose(),delete k[T])}}}function xd(e,n){function t(){let h=!1;const F=new Et;let Z=null;const ee=new Et(0,0,0,0);return{setMask:function(le){Z!==le&&!h&&(e.colorMask(le,le,le,le),Z=le)},setLocked:function(le){h=le},setClear:function(le,ce,Ae,$,De){De===!0&&(le*=$,ce*=$,Ae*=$),F.set(le,ce,Ae,$),ee.equals(F)===!1&&(e.clearColor(le,ce,Ae,$),ee.copy(F))},reset:function(){h=!1,Z=null,ee.set(-1,0,0,0)}}}function i(){let h=!1,F=!1,Z=null,ee=null,le=null;return{setReversed:function(ce){if(F!==ce){const Ae=n.get("EXT_clip_control");ce?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),F=ce;const $=le;le=null,this.setClear($)}},getReversed:function(){return F},setTest:function(ce){ce?he(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!h&&(e.depthMask(ce),Z=ce)},setFunc:function(ce){if(F&&(ce=wo[ce]),ee!==ce){switch(ce){case lo:e.depthFunc(e.NEVER);break;case so:e.depthFunc(e.ALWAYS);break;case oo:e.depthFunc(e.LESS);break;case pi:e.depthFunc(e.LEQUAL);break;case ro:e.depthFunc(e.EQUAL);break;case ao:e.depthFunc(e.GEQUAL);break;case io:e.depthFunc(e.GREATER);break;case no:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ee=ce}},setLocked:function(ce){h=ce},setClear:function(ce){le!==ce&&(le=ce,F&&(ce=1-ce),e.clearDepth(ce))},reset:function(){h=!1,Z=null,ee=null,le=null,F=!1}}}function l(){let h=!1,F=null,Z=null,ee=null,le=null,ce=null,Ae=null,$=null,De=null;return{setTest:function(Ee){h||(Ee?he(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(Ee){F!==Ee&&!h&&(e.stencilMask(Ee),F=Ee)},setFunc:function(Ee,fe,we){(Z!==Ee||ee!==fe||le!==we)&&(e.stencilFunc(Ee,fe,we),Z=Ee,ee=fe,le=we)},setOp:function(Ee,fe,we){(ce!==Ee||Ae!==fe||$!==we)&&(e.stencilOp(Ee,fe,we),ce=Ee,Ae=fe,$=we)},setLocked:function(Ee){h=Ee},setClear:function(Ee){De!==Ee&&(e.clearStencil(Ee),De=Ee)},reset:function(){h=!1,F=null,Z=null,ee=null,le=null,ce=null,Ae=null,$=null,De=null}}}const s=new t,d=new i,E=new l;let x={};const P=new WeakMap;let y={},I={},g={},M=new WeakMap,R=[],B=null,f=!1,c=null,S=null,N=null,A=null,L=null,m=null,a=null,p=new tt(0,0,0),k=0,T=!1,O=null,Y=null,D=null,W=null,Q=null;const j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=J>=1):K.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=J>=2);let te=null,Me={};const xe=e.getParameter(e.SCISSOR_BOX),We=e.getParameter(e.VIEWPORT),X=new Et().fromArray(xe),pe=new Et().fromArray(We);function ve(h,F,Z,ee){const le=new Uint8Array(4),ce=e.createTexture();e.bindTexture(h,ce),e.texParameteri(h,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(h,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<Z;Ae++)h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY?e.texImage3D(F,0,e.RGBA,1,1,ee,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(F+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return ce}const be={};be[e.TEXTURE_2D]=ve(e.TEXTURE_2D,e.TEXTURE_2D,1),be[e.TEXTURE_CUBE_MAP]=ve(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[e.TEXTURE_2D_ARRAY]=ve(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),be[e.TEXTURE_3D]=ve(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),d.setClear(1),E.setClear(0),he(e.DEPTH_TEST),d.setFunc(pi),je(!1),Pt(_i),he(e.CULL_FACE),it(Qt);function he(h){y[h]!==!0&&(e.enable(h),y[h]=!0)}function Ie(h){y[h]!==!1&&(e.disable(h),y[h]=!1)}function gt(h,F){return h===e.FRAMEBUFFER?g[e.DRAW_FRAMEBUFFER]===F&&g[e.READ_FRAMEBUFFER]===F?!1:(e.bindFramebuffer(e.FRAMEBUFFER,F),g[e.DRAW_FRAMEBUFFER]=F,g[e.READ_FRAMEBUFFER]=F,!0):g[h]===F?!1:(e.bindFramebuffer(h,F),g[h]=F,!0)}function Pe(h){return h===e.FRAMEBUFFER&&(h=e.DRAW_FRAMEBUFFER),g[h]||null}function Ke(h,F){let Z=R,ee=!1;if(h){Z=M.get(F),Z===void 0&&(Z=[],M.set(F,Z));const le=h.textures;if(Z.length!==le.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,Ae=le.length;ce<Ae;ce++)Z[ce]=e.COLOR_ATTACHMENT0+ce;Z.length=le.length,ee=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,ee=!0);ee&&e.drawBuffers(Z)}function $e(h){return B!==h?(e.useProgram(h),B=h,!0):!1}const Oe={[fn]:e.FUNC_ADD,[xr]:e.FUNC_SUBTRACT,[Mr]:e.FUNC_REVERSE_SUBTRACT};Oe[Uo]=e.MIN,Oe[No]=e.MAX;const ut={[Fr]:e.ZERO,[Or]:e.ONE,[yr]:e.SRC_COLOR,[Ir]:e.SRC_ALPHA,[Nr]:e.SRC_ALPHA_SATURATE,[Ur]:e.DST_COLOR,[wr]:e.DST_ALPHA,[Dr]:e.ONE_MINUS_SRC_COLOR,[Lr]:e.ONE_MINUS_SRC_ALPHA,[Pr]:e.ONE_MINUS_DST_COLOR,[Cr]:e.ONE_MINUS_DST_ALPHA,[br]:e.CONSTANT_COLOR,[Ar]:e.ONE_MINUS_CONSTANT_COLOR,[Rr]:e.CONSTANT_ALPHA,[Tr]:e.ONE_MINUS_CONSTANT_ALPHA};function it(h,F,Z,ee,le,ce,Ae,$,De,Ee){if(h===Qt){f===!0&&(Ie(e.BLEND),f=!1);return}if(f===!1&&(he(e.BLEND),f=!0),h!==uo){if(h!==c||Ee!==T){if((S!==fn||L!==fn)&&(e.blendEquation(e.FUNC_ADD),S=fn,L=fn),Ee)switch(h){case Tn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Si:e.blendFunc(e.ONE,e.ONE);break;case vi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case gi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:et("WebGLState: Invalid blending: ",h);break}else switch(h){case Tn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Si:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case vi:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gi:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",h);break}N=null,A=null,m=null,a=null,p.set(0,0,0),k=0,c=h,T=Ee}return}le=le||F,ce=ce||Z,Ae=Ae||ee,(F!==S||le!==L)&&(e.blendEquationSeparate(Oe[F],Oe[le]),S=F,L=le),(Z!==N||ee!==A||ce!==m||Ae!==a)&&(e.blendFuncSeparate(ut[Z],ut[ee],ut[ce],ut[Ae]),N=Z,A=ee,m=ce,a=Ae),($.equals(p)===!1||De!==k)&&(e.blendColor($.r,$.g,$.b,De),p.copy($),k=De),c=h,T=!1}function Tt(h,F){h.side===Ft?Ie(e.CULL_FACE):he(e.CULL_FACE);let Z=h.side===xt;F&&(Z=!Z),je(Z),h.blending===Tn&&h.transparent===!1?it(Qt):it(h.blending,h.blendEquation,h.blendSrc,h.blendDst,h.blendEquationAlpha,h.blendSrcAlpha,h.blendDstAlpha,h.blendColor,h.blendAlpha,h.premultipliedAlpha),d.setFunc(h.depthFunc),d.setTest(h.depthTest),d.setMask(h.depthWrite),s.setMask(h.colorWrite);const ee=h.stencilWrite;E.setTest(ee),ee&&(E.setMask(h.stencilWriteMask),E.setFunc(h.stencilFunc,h.stencilRef,h.stencilFuncMask),E.setOp(h.stencilFail,h.stencilZFail,h.stencilZPass)),Mt(h.polygonOffset,h.polygonOffsetFactor,h.polygonOffsetUnits),h.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function je(h){O!==h&&(h?e.frontFace(e.CW):e.frontFace(e.CCW),O=h)}function Pt(h){h!==co?(he(e.CULL_FACE),h!==Y&&(h===_i?e.cullFace(e.BACK):h===fo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ie(e.CULL_FACE),Y=h}function pt(h){h!==D&&(G&&e.lineWidth(h),D=h)}function Mt(h,F,Z){h?(he(e.POLYGON_OFFSET_FILL),(W!==F||Q!==Z)&&(W=F,Q=Z,d.getReversed()&&(F=-F,Z=-Z),e.polygonOffset(F,Z))):Ie(e.POLYGON_OFFSET_FILL)}function Rt(h){h?he(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function At(h){h===void 0&&(h=e.TEXTURE0+j-1),te!==h&&(e.activeTexture(h),te=h)}function v(h,F,Z){Z===void 0&&(te===null?Z=e.TEXTURE0+j-1:Z=te);let ee=Me[Z];ee===void 0&&(ee={type:void 0,texture:void 0},Me[Z]=ee),(ee.type!==h||ee.texture!==F)&&(te!==Z&&(e.activeTexture(Z),te=Z),e.bindTexture(h,F||be[h]),ee.type=h,ee.texture=F)}function bt(){const h=Me[te];h!==void 0&&h.type!==void 0&&(e.bindTexture(h.type,null),h.type=void 0,h.texture=void 0)}function Qe(){try{e.compressedTexImage2D(...arguments)}catch(h){et("WebGLState:",h)}}function Je(){try{e.compressedTexImage3D(...arguments)}catch(h){et("WebGLState:",h)}}function ae(){try{e.texSubImage2D(...arguments)}catch(h){et("WebGLState:",h)}}function ot(){try{e.texSubImage3D(...arguments)}catch(h){et("WebGLState:",h)}}function Re(){try{e.compressedTexSubImage2D(...arguments)}catch(h){et("WebGLState:",h)}}function Le(){try{e.compressedTexSubImage3D(...arguments)}catch(h){et("WebGLState:",h)}}function u(){try{e.texStorage2D(...arguments)}catch(h){et("WebGLState:",h)}}function r(){try{e.texStorage3D(...arguments)}catch(h){et("WebGLState:",h)}}function b(){try{e.texImage2D(...arguments)}catch(h){et("WebGLState:",h)}}function q(){try{e.texImage3D(...arguments)}catch(h){et("WebGLState:",h)}}function z(h){return I[h]!==void 0?I[h]:e.getParameter(h)}function ne(h,F){I[h]!==F&&(e.pixelStorei(h,F),I[h]=F)}function re(h){X.equals(h)===!1&&(e.scissor(h.x,h.y,h.z,h.w),X.copy(h))}function H(h){pe.equals(h)===!1&&(e.viewport(h.x,h.y,h.z,h.w),pe.copy(h))}function V(h,F){let Z=P.get(F);Z===void 0&&(Z=new WeakMap,P.set(F,Z));let ee=Z.get(h);ee===void 0&&(ee=e.getUniformBlockIndex(F,h.name),e.uniformBlockBinding(F,ee,ee),Z.set(h,ee))}function ie(h,F,Z){const le=P.get(F).get(h);x[le]!==Z&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,Z),x[le]=Z)}function me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),y={},I={},te=null,Me={},g={},x={},M=new WeakMap,R=[],B=null,f=!1,c=null,S=null,N=null,A=null,L=null,m=null,a=null,p=new tt(0,0,0),k=0,T=!1,O=null,Y=null,D=null,W=null,Q=null,X.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),s.reset(),d.reset(),E.reset()}return{buffers:{color:s,depth:d,stencil:E},enable:he,disable:Ie,bindFramebuffer:gt,getBoundFramebuffer:Pe,drawBuffers:Ke,useProgram:$e,setBlending:it,setMaterial:Tt,setFlipSided:je,setCullFace:Pt,setLineWidth:pt,setPolygonOffset:Mt,setScissorTest:Rt,activeTexture:At,bindTexture:v,unbindTexture:bt,compressedTexImage2D:Qe,compressedTexImage3D:Je,texImage2D:b,texImage3D:q,pixelStorei:ne,getParameter:z,updateUBOMapping:V,uniformBlockBinding:ie,texStorage2D:u,texStorage3D:r,texSubImage2D:ae,texSubImage3D:ot,compressedTexSubImage2D:Re,compressedTexSubImage3D:Le,scissor:re,viewport:H,reset:me}}function Td(e,n,t,i,l,s,d){const E=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),P=new Ze,y=new WeakMap,I=new Set;let g;const M=new WeakMap,R=new Set,B=new FinalizationRegistry(u=>R.delete(u));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(u,r){return f?new OffscreenCanvas(u,r):Ao("canvas")}function S(u,r,b){let q=1;const z=Le(u);if((z.width>b||z.height>b)&&(q=b/Math.max(z.width,z.height)),q<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){const ne=Math.floor(q*z.width),re=Math.floor(q*z.height);g===void 0&&(g=c(ne,re));const H=r?c(ne,re):g;return H.width=ne,H.height=re,H.getContext("2d").drawImage(u,0,0,ne,re),ke("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ne+"x"+re+")."),H}else return"data"in u&&ke("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),u;return u}function N(u){return u.type===Bt&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:u.generateMipmaps}function A(u){e.generateMipmap(u)}function L(u){return u.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?e.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function m(u,r,b,q,z,ne=!1){if(u!==null){if(e[u]!==void 0)return e[u];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let re;q&&(re=n.get("EXT_texture_norm16"),re||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=r;if(r===e.RED&&(b===e.FLOAT&&(H=e.R32F),b===e.HALF_FLOAT&&(H=e.R16F),b===e.UNSIGNED_BYTE&&(H=e.R8),b===e.UNSIGNED_SHORT&&re&&(H=re.R16_EXT),b===e.SHORT&&re&&(H=re.R16_SNORM_EXT)),r===e.RED_INTEGER&&(b===e.UNSIGNED_BYTE&&(H=e.R8UI),b===e.UNSIGNED_SHORT&&(H=e.R16UI),b===e.UNSIGNED_INT&&(H=e.R32UI),b===e.BYTE&&(H=e.R8I),b===e.SHORT&&(H=e.R16I),b===e.INT&&(H=e.R32I)),r===e.RG&&(b===e.FLOAT&&(H=e.RG32F),b===e.HALF_FLOAT&&(H=e.RG16F),b===e.UNSIGNED_BYTE&&(H=e.RG8),b===e.UNSIGNED_SHORT&&re&&(H=re.RG16_EXT),b===e.SHORT&&re&&(H=re.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(b===e.UNSIGNED_BYTE&&(H=e.RG8UI),b===e.UNSIGNED_SHORT&&(H=e.RG16UI),b===e.UNSIGNED_INT&&(H=e.RG32UI),b===e.BYTE&&(H=e.RG8I),b===e.SHORT&&(H=e.RG16I),b===e.INT&&(H=e.RG32I)),r===e.RGB_INTEGER&&(b===e.UNSIGNED_BYTE&&(H=e.RGB8UI),b===e.UNSIGNED_SHORT&&(H=e.RGB16UI),b===e.UNSIGNED_INT&&(H=e.RGB32UI),b===e.BYTE&&(H=e.RGB8I),b===e.SHORT&&(H=e.RGB16I),b===e.INT&&(H=e.RGB32I)),r===e.RGBA_INTEGER&&(b===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),b===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),b===e.UNSIGNED_INT&&(H=e.RGBA32UI),b===e.BYTE&&(H=e.RGBA8I),b===e.SHORT&&(H=e.RGBA16I),b===e.INT&&(H=e.RGBA32I)),r===e.RGB&&(b===e.UNSIGNED_SHORT&&re&&(H=re.RGB16_EXT),b===e.SHORT&&re&&(H=re.RGB16_SNORM_EXT),b===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),b===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),r===e.RGBA){const V=ne?ka:nt.getTransfer(z);b===e.FLOAT&&(H=e.RGBA32F),b===e.HALF_FLOAT&&(H=e.RGBA16F),b===e.UNSIGNED_BYTE&&(H=V===Ye?e.SRGB8_ALPHA8:e.RGBA8),b===e.UNSIGNED_SHORT&&re&&(H=re.RGBA16_EXT),b===e.SHORT&&re&&(H=re.RGBA16_SNORM_EXT),b===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),b===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&n.get("EXT_color_buffer_float"),H}function a(u,r){let b;return u?r===null||r===qt||r===rn?b=e.DEPTH24_STENCIL8:r===Bt?b=e.DEPTH32F_STENCIL8:r===Cn&&(b=e.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):r===null||r===qt||r===rn?b=e.DEPTH_COMPONENT24:r===Bt?b=e.DEPTH_COMPONENT32F:r===Cn&&(b=e.DEPTH_COMPONENT16),b}function p(u,r){return N(u)===!0||u.isFramebufferTexture&&u.minFilter!==Ct&&u.minFilter!==wt?Math.log2(Math.max(r.width,r.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?r.mipmaps.length:1}function k(u){const r=new WeakRef(u);i.get(u).__ref=r,R.add(r),B.register(u,r,r)}function T(u){const r=i.get(u).__ref;r!==void 0&&(R.delete(r),B.unregister(r))}function O(u){D(u.target)}function Y(u){W(u.target)}function D(u){u.removeEventListener("dispose",O),T(u),j(u),u.isVideoTexture&&y.delete(u),u.isHTMLTexture&&I.delete(u)}function W(u){u.removeEventListener("dispose",Y),T(u),J(u)}function Q(){for(const u of R){const r=u.deref();r!==void 0&&(r.isRenderTarget===!0?W(r):D(r))}R.clear(),I.clear()}function j(u){const r=i.get(u);if(r.__webglInit===void 0)return;const b=u.source,q=M.get(b);if(q){const z=q[r.__cacheKey];z.usedTimes--,z.usedTimes===0&&G(u),Object.keys(q).length===0&&M.delete(b)}i.remove(u)}function G(u){const r=i.get(u);e.deleteTexture(r.__webglTexture);const b=u.source,q=M.get(b);delete q[r.__cacheKey],d.memory.textures--}function J(u){const r=i.get(u);r.__depthDisposeCallback&&r.__depthDisposeCallback();const b=u.depthTexture;if(b&&b.renderTarget===u&&D(b),u.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(r.__webglFramebuffer[z]))for(let ne=0;ne<r.__webglFramebuffer[z].length;ne++)e.deleteFramebuffer(r.__webglFramebuffer[z][ne]);else e.deleteFramebuffer(r.__webglFramebuffer[z]);r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer[z])}else{if(Array.isArray(r.__webglFramebuffer))for(let z=0;z<r.__webglFramebuffer.length;z++)e.deleteFramebuffer(r.__webglFramebuffer[z]);else e.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&e.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let z=0;z<r.__webglColorRenderbuffer.length;z++)r.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(r.__webglColorRenderbuffer[z]);r.__webglDepthRenderbuffer&&e.deleteRenderbuffer(r.__webglDepthRenderbuffer)}const q=u.textures;for(let z=0,ne=q.length;z<ne;z++){const re=i.get(q[z]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),d.memory.textures--),i.remove(q[z])}i.remove(u)}let K=0;function te(){K=0}function Me(){return K}function xe(u){K=u}function We(){const u=K;return u>=l.maxTextures&&ke("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+l.maxTextures),K+=1,u}function X(u){const r=[];return r.push(u.wrapS),r.push(u.wrapT),r.push(u.wrapR||0),r.push(u.magFilter),r.push(u.minFilter),r.push(u.anisotropy),r.push(u.internalFormat),r.push(u.format),r.push(u.type),r.push(u.generateMipmaps),r.push(u.mipmapsAutoUpdate),r.push(u.premultiplyAlpha),r.push(u.flipY),r.push(u.unpackAlignment),r.push(u.colorSpace),r.join()}function pe(u,r){const b=i.get(u);if(u.isVideoTexture&&ot(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&b.__version!==u.version){const q=u.image;if(q===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{it(b,u,r);return}}else u.isExternalTexture&&(b.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,b.__webglTexture,e.TEXTURE0+r)}function ve(u,r){const b=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&b.__version!==u.version){it(b,u,r);return}else u.isExternalTexture&&(b.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,b.__webglTexture,e.TEXTURE0+r)}function be(u,r){const b=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&b.__version!==u.version){it(b,u,r);return}t.bindTexture(e.TEXTURE_3D,b.__webglTexture,e.TEXTURE0+r)}function he(u,r){const b=i.get(u);if(u.version>0&&b.__version!==u.version){Tt(b,u,r);return}t.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+r)}const Ie={[Gr]:e.REPEAT,[zn]:e.CLAMP_TO_EDGE,[Br]:e.MIRRORED_REPEAT},gt={[Ct]:e.NEAREST,[In]:e.NEAREST_MIPMAP_NEAREST,[hi]:e.NEAREST_MIPMAP_LINEAR,[wt]:e.LINEAR,[Hr]:e.LINEAR_MIPMAP_NEAREST,[hn]:e.LINEAR_MIPMAP_LINEAR},Pe={[Xr]:e.NEVER,[Ca]:e.ALWAYS,[zr]:e.LESS,[ba]:e.LEQUAL,[kr]:e.EQUAL,[Aa]:e.GEQUAL,[Wr]:e.GREATER,[Vr]:e.NOTEQUAL};function Ke(u,r){let b=r.magFilter,q=r.minFilter;if(r.type===Bt&&r.format!==an&&r.format!==Wt&&n.has("OES_texture_float_linear")===!1&&((b!==Ct||q!==Ct&&q!==In)&&Da("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),b=Ct,q=q!==Ct&&q!==wt&&r.mipmaps.length>0?In:Ct),e.texParameteri(u,e.TEXTURE_WRAP_S,Ie[r.wrapS]),e.texParameteri(u,e.TEXTURE_WRAP_T,Ie[r.wrapT]),(u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY)&&e.texParameteri(u,e.TEXTURE_WRAP_R,Ie[r.wrapR]),e.texParameteri(u,e.TEXTURE_MAG_FILTER,gt[b]),e.texParameteri(u,e.TEXTURE_MIN_FILTER,gt[q]),r.compareFunction&&(e.texParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(u,e.TEXTURE_COMPARE_FUNC,Pe[r.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(r.magFilter===Ct||r.minFilter!==hi&&r.minFilter!==hn||r.type===Bt&&n.has("OES_texture_float_linear")===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){const z=n.get("EXT_texture_filter_anisotropic");e.texParameterf(u,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,l.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function $e(u,r){let b=!1;u.__webglInit===void 0&&(u.__webglInit=!0,r.addEventListener("dispose",O),k(r));const q=r.source;let z=M.get(q);z===void 0&&(z={},M.set(q,z));const ne=X(r);if(ne!==u.__cacheKey){z[ne]===void 0&&(z[ne]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,b=!0),z[ne].usedTimes++;const re=z[u.__cacheKey];re!==void 0&&(z[u.__cacheKey].usedTimes--,re.usedTimes===0&&G(r)),u.__cacheKey=ne,u.__webglTexture=z[ne].texture}return b}function Oe(u,r,b){return Math.floor(Math.floor(u/b)/r)}function ut(u,r,b,q){const ne=u.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,b,q,r.data);else{ne.sort((me,h)=>me.start-h.start);let re=0;for(let me=1;me<ne.length;me++){const h=ne[re],F=ne[me],Z=h.start+h.count,ee=Oe(F.start,r.width,4),le=Oe(h.start,r.width,4);F.start<=Z+1&&ee===le&&Oe(F.start+F.count-1,r.width,4)===ee?h.count=Math.max(h.count,F.start+F.count-h.start):(++re,ne[re]=F)}ne.length=re+1;const H=t.getParameter(e.UNPACK_ROW_LENGTH),V=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let me=0,h=ne.length;me<h;me++){const F=ne[me],Z=Math.floor(F.start/4),ee=Math.ceil(F.count/4),le=Z%r.width,ce=Math.floor(Z/r.width),Ae=ee,$=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(e.TEXTURE_2D,0,le,ce,Ae,$,b,q,r.data)}u.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,H),t.pixelStorei(e.UNPACK_SKIP_PIXELS,V),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function it(u,r,b){let q=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(q=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(q=e.TEXTURE_3D);const z=$e(u,r),ne=r.source;t.bindTexture(q,u.__webglTexture,e.TEXTURE0+b);const re=i.get(ne);if(ne.version!==re.__version||z===!0){if(t.activeTexture(e.TEXTURE0+b),(typeof ImageBitmap<"u"&&r.image instanceof ImageBitmap)===!1){const $=nt.getPrimaries(nt.workingColorSpace),De=r.colorSpace===$t?null:nt.getPrimaries(r.colorSpace),Ee=r.colorSpace===$t||$===De?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let V=S(r.image,!1,l.maxTextureSize);V=Re(r,V);const ie=s.convert(r.format,r.colorSpace),me=s.convert(r.type);let h=m(r.internalFormat,ie,me,r.normalized,r.colorSpace,r.isVideoTexture);Ke(q,r);let F;const Z=r.mipmaps,ee=r.isVideoTexture!==!0,le=re.__version===void 0||z===!0,ce=ne.dataReady,Ae=p(r,V);if(r.isDepthTexture)h=a(r.format===Wt,r.type),le&&(ee?t.texStorage2D(e.TEXTURE_2D,1,h,V.width,V.height):t.texImage2D(e.TEXTURE_2D,0,h,V.width,V.height,0,ie,me,null));else if(r.isDataTexture)if(Z.length>0){ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,Z[0].width,Z[0].height);for(let $=0,De=Z.length;$<De;$++)F=Z[$],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,F.width,F.height,ie,me,F.data):t.texImage2D(e.TEXTURE_2D,$,h,F.width,F.height,0,ie,me,F.data);r.generateMipmaps=!1}else ee?(le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,V.width,V.height),ce&&ut(r,V,ie,me)):t.texImage2D(e.TEXTURE_2D,0,h,V.width,V.height,0,ie,me,V.data);else if(r.isCompressedTexture)if(r.isCompressedArrayTexture){ee&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,h,Z[0].width,Z[0].height,V.depth);for(let $=0,De=Z.length;$<De;$++)if(F=Z[$],r.format!==kt)if(ie!==null)if(ee){if(ce)if(r.layerUpdates.size>0){const Ee=ji(F.width,F.height,r.format,r.type);for(const fe of r.layerUpdates){const we=F.data.subarray(fe*Ee/F.data.BYTES_PER_ELEMENT,(fe+1)*Ee/F.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,fe,F.width,F.height,1,ie,we)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,F.width,F.height,V.depth,ie,F.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,$,h,F.width,F.height,V.depth,0,F.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?ce&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,F.width,F.height,V.depth,ie,me,F.data):t.texImage3D(e.TEXTURE_2D_ARRAY,$,h,F.width,F.height,V.depth,0,ie,me,F.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,Z[0].width,Z[0].height);for(let $=0,De=Z.length;$<De;$++)F=Z[$],r.format!==kt?ie!==null?ee?ce&&t.compressedTexSubImage2D(e.TEXTURE_2D,$,0,0,F.width,F.height,ie,F.data):t.compressedTexImage2D(e.TEXTURE_2D,$,h,F.width,F.height,0,F.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,F.width,F.height,ie,me,F.data):t.texImage2D(e.TEXTURE_2D,$,h,F.width,F.height,0,ie,me,F.data)}else if(r.isDataArrayTexture)if(ee){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,h,V.width,V.height,V.depth),ce)if(r.layerUpdates.size>0){const $=ji(V.width,V.height,r.format,r.type);for(const De of r.layerUpdates){const Ee=V.data.subarray(De*$/V.data.BYTES_PER_ELEMENT,(De+1)*$/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,De,V.width,V.height,1,ie,me,Ee)}r.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ie,me,V.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,h,V.width,V.height,V.depth,0,ie,me,V.data);else if(r.isData3DTexture)ee?(le&&t.texStorage3D(e.TEXTURE_3D,Ae,h,V.width,V.height,V.depth),ce&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ie,me,V.data)):t.texImage3D(e.TEXTURE_3D,0,h,V.width,V.height,V.depth,0,ie,me,V.data);else if(r.isFramebufferTexture){if(le)if(ee)t.texStorage2D(e.TEXTURE_2D,Ae,h,V.width,V.height);else{let $=V.width,De=V.height;for(let Ee=0;Ee<Ae;Ee++)t.texImage2D(e.TEXTURE_2D,Ee,h,$,De,0,ie,me,null),$>>=1,De>>=1}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const $=e.canvas;if($.getAttribute("content")!=="drawable"&&$.setAttribute("content","drawable"),V.hasAttribute("drawable")||V.setAttribute("drawable",""),V.parentNode!==$){$.appendChild(V),I.add(r),$.onpaint=we=>{const rt=we.changedElements;for(const Lt of I)rt.includes(Lt.image)&&(Lt.needsUpdate=!0)},$.requestPaint();return}let De;try{De=$.getElementImageDefaultSize(V)}catch(we){if(we.name!=="InvalidStateError")throw we;$.requestPaint();return}const Ee=Math.ceil(De.width),fe=Math.ceil(De.height);if(Ee===0||fe===0)return;(le||u.__width!==Ee||u.__height!==fe)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ee,fe,0,e.RGBA,e.UNSIGNED_BYTE,null),u.__width=Ee,u.__height=fe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,V,{width:Ee,height:fe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Z.length>0){if(ee&&le){const $=Le(Z[0]);t.texStorage2D(e.TEXTURE_2D,Ae,h,$.width,$.height)}for(let $=0,De=Z.length;$<De;$++)F=Z[$],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,ie,me,F):t.texImage2D(e.TEXTURE_2D,$,h,ie,me,F);r.generateMipmaps=!1}else if(ee){if(le){const $=Le(V);t.texStorage2D(e.TEXTURE_2D,Ae,h,$.width,$.height)}ce&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,me,V)}else t.texImage2D(e.TEXTURE_2D,0,h,ie,me,V);N(r)&&r.mipmapsAutoUpdate===!0&&A(q),re.__version=ne.version,r.onUpdate&&r.onUpdate(r)}u.__version=r.version}function Tt(u,r,b){if(r.image.length!==6)return;const q=$e(u,r),z=r.source;t.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture,e.TEXTURE0+b);const ne=i.get(z);if(z.version!==ne.__version||q===!0){t.activeTexture(e.TEXTURE0+b);const re=nt.getPrimaries(nt.workingColorSpace),H=r.colorSpace===$t?null:nt.getPrimaries(r.colorSpace),V=r.colorSpace===$t||re===H?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const ie=r.isCompressedTexture||r.image[0].isCompressedTexture,me=r.image[0]&&r.image[0].isDataTexture,h=[];for(let fe=0;fe<6;fe++)!ie&&!me?h[fe]=S(r.image[fe],!0,l.maxCubemapSize):h[fe]=me?r.image[fe].image:r.image[fe],h[fe]=Re(r,h[fe]);const F=h[0],Z=s.convert(r.format,r.colorSpace),ee=s.convert(r.type);let le=m(r.internalFormat,Z,ee,r.normalized,r.colorSpace);const ce=r.isVideoTexture!==!0,Ae=ne.__version===void 0||q===!0,$=z.dataReady;let De=p(r,F);Ke(e.TEXTURE_CUBE_MAP,r);let Ee;if(r.isDepthTexture){if(le=a(r.format===Wt,r.type),Ae)if(ce)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,F.width,F.height);else for(let fe=0;fe<6;fe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,F.width,F.height,0,Z,ee,null)}else if(ie){ce&&Ae&&t.texStorage2D(e.TEXTURE_CUBE_MAP,De,le,F.width,F.height);for(let fe=0;fe<6;fe++){Ee=h[fe].mipmaps;for(let we=0;we<Ee.length;we++){const rt=Ee[we];r.format!==kt?Z!==null?ce?$&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,0,0,rt.width,rt.height,Z,rt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,le,rt.width,rt.height,0,rt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,0,0,rt.width,rt.height,Z,ee,rt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,le,rt.width,rt.height,0,Z,ee,rt.data)}}}else{if(Ee=r.mipmaps,ce&&Ae){Ee.length>0&&De++;const fe=Le(h[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,De,le,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,h[fe].width,h[fe].height,Z,ee,h[fe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,h[fe].width,h[fe].height,0,Z,ee,h[fe].data);for(let we=0;we<Ee.length;we++){const Lt=Ee[we].image[fe].image;ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,0,0,Lt.width,Lt.height,Z,ee,Lt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,le,Lt.width,Lt.height,0,Z,ee,Lt.data)}}else{ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Z,ee,h[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,Z,ee,h[fe]);for(let we=0;we<Ee.length;we++){const rt=Ee[we];ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,0,0,Z,ee,rt.image[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,le,Z,ee,rt.image[fe])}}}N(r)&&r.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),ne.__version=z.version,r.onUpdate&&r.onUpdate(r)}u.__version=r.version}function je(u,r,b,q,z,ne){const re=s.convert(b.format,b.colorSpace),H=s.convert(b.type),V=m(b.internalFormat,re,H,b.normalized,b.colorSpace),ie=i.get(r),me=i.get(b);if(me.__renderTarget=r,!ie.__hasExternalTextures){const h=Math.max(1,r.width>>ne),F=Math.max(1,r.height>>ne);z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?t.texImage3D(z,ne,V,h,F,r.depth,0,re,H,null):t.texImage2D(z,ne,V,h,F,0,re,H,null)}t.bindFramebuffer(e.FRAMEBUFFER,u),ae(r)?E.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,z,me.__webglTexture,0,Je(r)):(z===e.TEXTURE_2D||z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,q,z,me.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Pt(u,r,b){if(e.bindRenderbuffer(e.RENDERBUFFER,u),r.depthBuffer){const q=r.depthTexture,z=q&&q.isDepthTexture?q.type:null,ne=a(r.stencilBuffer,z),re=r.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(r)?E.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Je(r),ne,r.width,r.height):b?e.renderbufferStorageMultisample(e.RENDERBUFFER,Je(r),ne,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,ne,r.width,r.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,u)}else{const q=r.textures;for(let z=0;z<q.length;z++){const ne=q[z],re=s.convert(ne.format,ne.colorSpace),H=s.convert(ne.type),V=m(ne.internalFormat,re,H,ne.normalized,ne.colorSpace);ae(r)?E.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Je(r),V,r.width,r.height):b?e.renderbufferStorageMultisample(e.RENDERBUFFER,Je(r),V,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,V,r.width,r.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pt(u,r,b){const q=r.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,u),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(r.depthTexture);z.__renderTarget=r;const ne=q?r.depthTexture.image[0]:r.depthTexture.image;(!z.__webglTexture||ne.width!==r.width||ne.height!==r.height)&&(ne.width=r.width,ne.height=r.height,r.depthTexture.needsUpdate=!0),q?he(r.depthTexture,0):pe(r.depthTexture,0);const re=z.__webglTexture,H=Je(r),V=q?e.TEXTURE_CUBE_MAP_POSITIVE_X+b:e.TEXTURE_2D,ie=r.depthTexture.format===Wt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===an)ae(r)?E.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,V,re,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,ie,V,re,0);else if(r.depthTexture.format===Wt)ae(r)?E.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,V,re,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,ie,V,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(u){const r=i.get(u),b=u.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==u.depthTexture){const q=u.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),q){const z=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,q.removeEventListener("dispose",z)};q.addEventListener("dispose",z),r.__depthDisposeCallback=z}r.__boundDepthTexture=q}if(u.depthTexture&&!r.__autoAllocateDepthBuffer)if(b)for(let q=0;q<6;q++)pt(r.__webglFramebuffer[q],u,q);else u.texture.mipmaps.length>0?pt(r.__webglFramebuffer[0],u,0):pt(r.__webglFramebuffer,u,0);else if(b){r.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[q]),r.__webglDepthbuffer[q]===void 0)r.__webglDepthbuffer[q]=e.createRenderbuffer(),Pt(r.__webglDepthbuffer[q],u,!1);else{const z=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=r.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),Pt(r.__webglDepthbuffer,u,!1);else{const z=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Rt(u,r,b){const q=i.get(u);r!==void 0&&je(q.__webglFramebuffer,u,u.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),b!==void 0&&Mt(u)}function At(u){const r=u.texture,b=i.get(u),q=i.get(r);u.addEventListener("dispose",Y),k(u);const z=u.textures,ne=u.isWebGLCubeRenderTarget===!0,re=z.length>1;if(re||(q.__webglTexture===void 0&&(q.__webglTexture=e.createTexture()),q.__version=r.version,d.memory.textures++),ne){b.__webglFramebuffer=[];for(let H=0;H<6;H++)if(r.mipmaps.length>0){b.__webglFramebuffer[H]=[];for(let V=0;V<r.mipmaps.length;V++)b.__webglFramebuffer[H][V]=e.createFramebuffer()}else b.__webglFramebuffer[H]=e.createFramebuffer()}else{if(r.mipmaps.length>0){b.__webglFramebuffer=[];for(let H=0;H<r.mipmaps.length;H++)b.__webglFramebuffer[H]=e.createFramebuffer()}else b.__webglFramebuffer=e.createFramebuffer();if(re)for(let H=0,V=z.length;H<V;H++){const ie=i.get(z[H]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),d.memory.textures++)}if(u.samples>0&&ae(u)===!1){b.__webglMultisampledFramebuffer=e.createFramebuffer(),b.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let H=0;H<z.length;H++){const V=z[H];b.__webglColorRenderbuffer[H]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,b.__webglColorRenderbuffer[H]);const ie=s.convert(V.format,V.colorSpace),me=s.convert(V.type),h=m(V.internalFormat,ie,me,V.normalized,V.colorSpace,u.isXRRenderTarget===!0),F=Je(u);e.renderbufferStorageMultisample(e.RENDERBUFFER,F,h,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,b.__webglColorRenderbuffer[H])}e.bindRenderbuffer(e.RENDERBUFFER,null),u.depthBuffer&&(b.__webglDepthRenderbuffer=e.createRenderbuffer(),Pt(b.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),Ke(e.TEXTURE_CUBE_MAP,r);for(let H=0;H<6;H++)if(r.mipmaps.length>0)for(let V=0;V<r.mipmaps.length;V++)je(b.__webglFramebuffer[H][V],u,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,V);else je(b.__webglFramebuffer[H],u,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);N(r)?A(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}else if(re){for(let H=0,V=z.length;H<V;H++){const ie=z[H],me=i.get(ie);let h=e.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(h=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(h,me.__webglTexture),Ke(h,ie),je(b.__webglFramebuffer,u,ie,e.COLOR_ATTACHMENT0+H,h,0),N(ie)&&A(h)}t.unbindTexture()}else{let H=e.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(H=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(H,q.__webglTexture),Ke(H,r),r.mipmaps.length>0)for(let V=0;V<r.mipmaps.length;V++)je(b.__webglFramebuffer[V],u,r,e.COLOR_ATTACHMENT0,H,V);else je(b.__webglFramebuffer,u,r,e.COLOR_ATTACHMENT0,H,0);N(r)?A(H):r.mipmaps.length>0&&e.texParameteri(H,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&Mt(u)}function v(u){const r=u.textures;for(let b=0,q=r.length;b<q;b++){const z=r[b];if(N(z)&&z.mipmapsAutoUpdate===!0){const ne=L(u),re=i.get(z).__webglTexture;t.bindTexture(ne,re),A(ne),t.unbindTexture()}}}const bt=[];function Qe(u){if(u.samples>0){if(ae(u)===!1){const r=u.textures,b=u.width,q=u.height;let z=e.COLOR_BUFFER_BIT;const ne=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=i.get(u),H=r.length>1;if(H)for(let ie=0;ie<r.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ie=0;ie<r.length;ie++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(z|=e.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(z|=e.STENCIL_BUFFER_BIT)),H){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const me=i.get(r[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me,0)}e.blitFramebuffer(0,0,b,q,0,0,b,q,z,e.NEAREST),x===!0&&(bt.length=0,bt.push(e.COLOR_ATTACHMENT0+ie),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&bt.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),H)for(let ie=0;ie<r.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const me=i.get(r[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,me,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&x){const r=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[r])}}}function Je(u){return Math.min(l.maxSamples,u.samples)}function ae(u){const r=i.get(u);return u.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&r.__useRenderToTexture!==!1}function ot(u){const r=d.render.frame;y.get(u)!==r&&(y.set(u,r),u.update())}function Re(u,r){const b=u.colorSpace,q=u.format,z=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||b!==ja&&b!==$t&&(nt.getTransfer(b)===Ye?(q!==kt||z!==yt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",b)),r}function Le(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(P.width=u.naturalWidth||u.width,P.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(P.width=u.displayWidth,P.height=u.displayHeight):(P.width=u.width,P.height=u.height),P}this.allocateTextureUnit=We,this.resetTextureUnits=te,this.getTextureUnits=Me,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=ve,this.setTexture3D=be,this.setTextureCube=he,this.rebindTextures=Rt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=v,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=je,this.useMultisampledRTT=ae,this.dispose=Q}function Rd(e,n){function t(i,l=$t){let s;const d=nt.getTransfer(l);if(i===yt)return e.UNSIGNED_BYTE;if(i===ya)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Oa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===mo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===_o)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===go)return e.BYTE;if(i===vo)return e.SHORT;if(i===Cn)return e.UNSIGNED_SHORT;if(i===Va)return e.INT;if(i===qt)return e.UNSIGNED_INT;if(i===Bt)return e.FLOAT;if(i===Ht)return e.HALF_FLOAT;if(i===So)return e.ALPHA;if(i===Eo)return e.RGB;if(i===kt)return e.RGBA;if(i===an)return e.DEPTH_COMPONENT;if(i===Wt)return e.DEPTH_STENCIL;if(i===Mo)return e.RED;if(i===Ia)return e.RED_INTEGER;if(i===nn)return e.RG;if(i===Na)return e.RG_INTEGER;if(i===Ua)return e.RGBA_INTEGER;if(i===Fn||i===Bn||i===Gn||i===Hn)if(d===Ye)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gn)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mi||i===xi||i===Ti||i===Ri)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mi)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xi)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ti)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ri)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ai||i===bi||i===Ci||i===Pi||i===Li||i===Yn||i===Di)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ai||i===bi)return d===Ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ci)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pi)return s.COMPRESSED_R11_EAC;if(i===Li)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Yn)return s.COMPRESSED_RG11_EAC;if(i===Di)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wi||i===Ui||i===Ni||i===Ii||i===yi||i===Oi||i===Fi||i===Bi||i===Gi||i===Hi||i===Vi||i===Wi||i===ki||i===zi)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wi)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ui)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ni)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ii)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yi)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oi)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fi)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bi)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gi)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hi)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vi)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wi)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ki)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zi)return d===Ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xi||i===Yi||i===Ki)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===Xi)return d===Ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yi)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ki)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qi||i===Zi||i===Kn||i===$i)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===qi)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zi)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kn)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$i)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Ad=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Cd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ha(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new tn({vertexShader:Ad,fragmentShader:bd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kt(new Fa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pd extends Qr{constructor(n,t){super();const i=this;let l=null,s=1,d=null,E="local-floor",x=1,P=null,y=null,I=null,g=null,M=null,R=null;const B=typeof XRWebGLBinding<"u",f=new Cd,c={},S=t.getContextAttributes();let N=null,A=null;const L=[],m=[],a=new Ze;let p=null,k=null;const T=new yn;T.viewport=new Et;const O=new yn;O.viewport=new Et;const Y=[T,O],D=new Jr;let W=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let pe=L[X];return pe===void 0&&(pe=new On,L[X]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(X){let pe=L[X];return pe===void 0&&(pe=new On,L[X]=pe),pe.getGripSpace()},this.getHand=function(X){let pe=L[X];return pe===void 0&&(pe=new On,L[X]=pe),pe.getHandSpace()};function j(X){const pe=m.indexOf(X.inputSource);if(pe===-1)return;const ve=L[pe];ve!==void 0&&(ve.update(X.inputSource,X.frame,P||d),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){l.removeEventListener("select",j),l.removeEventListener("selectstart",j),l.removeEventListener("selectend",j),l.removeEventListener("squeeze",j),l.removeEventListener("squeezestart",j),l.removeEventListener("squeezeend",j),l.removeEventListener("end",G),l.removeEventListener("inputsourceschange",J);for(let X=0;X<L.length;X++){const pe=m[X];pe!==null&&(m[X]=null,L[X].disconnect(pe))}W=null,Q=null,f.reset();for(const X in c)delete c[X];if(n.setRenderTarget(N),M=null,g=null,I=null,l=null,A=null,We.stop(),i.isPresenting=!1,n.setPixelRatio(p),n.setSize(a.width,a.height,!1),k!==null){const X=k.camera;X.fov=k.fov,X.zoom=k.zoom,X.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){E=X,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return P||d},this.setReferenceSpace=function(X){P=X},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return I===null&&B&&(I=new XRWebGLBinding(l,t)),I},this.getFrame=function(){return R},this.getSession=function(){return l},this.setSession=async function(X){if(l=X,l!==null){if(N=n.getRenderTarget(),l.addEventListener("select",j),l.addEventListener("selectstart",j),l.addEventListener("selectend",j),l.addEventListener("squeeze",j),l.addEventListener("squeezestart",j),l.addEventListener("squeezeend",j),l.addEventListener("end",G),l.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),p=n.getPixelRatio(),n.getSize(a),B&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,be=null,he=null;S.depth&&(he=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=S.stencil?Wt:an,be=S.stencil?rn:qt);const Ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};I=this.getBinding(),g=I.createProjectionLayer(Ie),l.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),A=new Ot(g.textureWidth,g.textureHeight,{format:kt,type:yt,depthTexture:new _n(g.textureWidth,g.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:n.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};M=new XRWebGLLayer(l,t,ve),l.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),A=new Ot(M.framebufferWidth,M.framebufferHeight,{format:kt,type:yt,colorSpace:n.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(x),P=null,d=await l.requestReferenceSpace(E),We.setContext(l),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function J(X){for(let pe=0;pe<X.removed.length;pe++){const ve=X.removed[pe],be=m.indexOf(ve);be>=0&&(m[be]=null,L[be].disconnect(ve))}for(let pe=0;pe<X.added.length;pe++){const ve=X.added[pe];let be=m.indexOf(ve);if(be===-1){for(let Ie=0;Ie<L.length;Ie++)if(Ie>=m.length){m.push(ve),be=Ie;break}else if(m[Ie]===null){m[Ie]=ve,be=Ie;break}if(be===-1)break}const he=L[be];he&&he.connect(ve)}}function K(X,pe){pe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(pe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(l===null)return;let pe=X.near,ve=X.far;f.texture!==null&&(f.depthNear>0&&(pe=f.depthNear),f.depthFar>0&&(ve=f.depthFar)),D.near=O.near=T.near=pe,D.far=O.far=T.far=ve,(W!==D.near||Q!==D.far)&&(l.updateRenderState({depthNear:D.near,depthFar:D.far}),W=D.near,Q=D.far),D.layers.mask=X.layers.mask|6,T.layers.mask=D.layers.mask&-5,O.layers.mask=D.layers.mask&-3;const be=X.parent,he=D.cameras;K(D,be);for(let Ie=0;Ie<he.length;Ie++)K(he[Ie],be);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),k===null&&X.isPerspectiveCamera&&(k={camera:X,fov:X.fov,zoom:X.zoom}),te(X,D,be)};function te(X,pe,ve){ve===null?X.matrix.copy(pe.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(pe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(pe.projectionMatrix),X.projectionMatrixInverse.copy(pe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=eo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(g===null&&M===null))return x},this.setFoveation=function(X){x=X,g!==null&&(g.fixedFoveation=X),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(X){return c[X]};let Me=null;function xe(X,pe){if(y=pe.getViewerPose(P||d),R=pe,y!==null){const ve=y.views;M!==null&&(n.setRenderTargetFramebuffer(A,M.framebuffer),n.setRenderTarget(A));let be=!1;ve.length!==D.cameras.length&&(D.cameras.length=0,be=!0);for(let Pe=0;Pe<ve.length;Pe++){const Ke=ve[Pe];let $e=null;if(M!==null)$e=M.getViewport(Ke);else{const ut=I.getViewSubImage(g,Ke);$e=ut.viewport,Pe===0&&(n.setRenderTargetTextures(A,ut.colorTexture,ut.depthStencilTexture),n.setRenderTarget(A))}let Oe=Y[Pe];Oe===void 0&&(Oe=new yn,Oe.layers.enable(Pe),Oe.viewport=new Et,Y[Pe]=Oe),Oe.matrix.fromArray(Ke.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ke.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set($e.x,$e.y,$e.width,$e.height),Pe===0&&(D.matrix.copy(Oe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),be===!0&&D.cameras.push(Oe)}const he=l.enabledFeatures;if(he&&he.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&B){I=i.getBinding();const Pe=I.getDepthInformation(ve[0]);Pe&&Pe.isValid&&Pe.texture&&f.init(Pe,l.renderState)}if(he&&he.includes("camera-access")&&B){n.state.unbindTexture(),I=i.getBinding();for(let Pe=0;Pe<ve.length;Pe++){const Ke=ve[Pe].camera;if(Ke){let $e=c[Ke];$e||($e=new Ha,c[Ke]=$e);const Oe=I.getCameraImage(Ke);$e.sourceTexture=Oe}}}}for(let ve=0;ve<L.length;ve++){const be=m[ve],he=L[ve];be!==null&&he!==void 0&&he.update(be,pe,P||d)}Me&&Me(X,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),R=null}const We=new Qa;We.setAnimationLoop(xe),this.setAnimationLoop=function(X){Me=X},this.dispose=function(){}}}const Ld=new en,cr=new Be;cr.set(-1,0,0,0,1,0,0,0,1);function Dd(e,n){function t(f,c){f.matrixAutoUpdate===!0&&f.updateMatrix(),c.value.copy(f.matrix)}function i(f,c){c.color.getRGB(f.fogColor.value,Ba(e)),c.isFog?(f.fogNear.value=c.near,f.fogFar.value=c.far):c.isFogExp2&&(f.fogDensity.value=c.density)}function l(f,c,S,N,A){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(f,c):c.isMeshLambertMaterial?(s(f,c),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(f,c),I(f,c)):c.isMeshPhongMaterial?(s(f,c),y(f,c),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(f,c),g(f,c),c.isMeshPhysicalMaterial&&M(f,c,A)):c.isMeshMatcapMaterial?(s(f,c),R(f,c)):c.isMeshDepthMaterial?s(f,c):c.isMeshDistanceMaterial?(s(f,c),B(f,c)):c.isMeshNormalMaterial?s(f,c):c.isLineBasicMaterial?(d(f,c),c.isLineDashedMaterial&&E(f,c)):c.isPointsMaterial?x(f,c,S,N):c.isSpriteMaterial?P(f,c):c.isShadowMaterial?(f.color.value.copy(c.color),f.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(f,c){f.opacity.value=c.opacity,c.color&&f.diffuse.value.copy(c.color),c.emissive&&f.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(f.map.value=c.map,t(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.bumpMap&&(f.bumpMap.value=c.bumpMap,t(c.bumpMap,f.bumpMapTransform),f.bumpScale.value=c.bumpScale,c.side===xt&&(f.bumpScale.value*=-1)),c.normalMap&&(f.normalMap.value=c.normalMap,t(c.normalMap,f.normalMapTransform),f.normalScale.value.copy(c.normalScale),c.side===xt&&f.normalScale.value.negate()),c.displacementMap&&(f.displacementMap.value=c.displacementMap,t(c.displacementMap,f.displacementMapTransform),f.displacementScale.value=c.displacementScale,f.displacementBias.value=c.displacementBias),c.emissiveMap&&(f.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,f.emissiveMapTransform)),c.specularMap&&(f.specularMap.value=c.specularMap,t(c.specularMap,f.specularMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest);const S=n.get(c),N=S.envMap,A=S.envMapRotation;N&&(f.envMap.value=N,f.envMapRotation.value.setFromMatrix4(Ld.makeRotationFromEuler(A)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(cr),f.reflectivity.value=c.reflectivity,f.ior.value=c.ior,f.refractionRatio.value=c.refractionRatio),c.lightMap&&(f.lightMap.value=c.lightMap,f.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,f.lightMapTransform)),c.aoMap&&(f.aoMap.value=c.aoMap,f.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,f.aoMapTransform))}function d(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,c.map&&(f.map.value=c.map,t(c.map,f.mapTransform))}function E(f,c){f.dashSize.value=c.dashSize,f.totalSize.value=c.dashSize+c.gapSize,f.scale.value=c.scale}function x(f,c,S,N){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.size.value=c.size*S,f.scale.value=N*.5,c.map&&(f.map.value=c.map,t(c.map,f.uvTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function P(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.rotation.value=c.rotation,c.map&&(f.map.value=c.map,t(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function y(f,c){f.specular.value.copy(c.specular),f.shininess.value=Math.max(c.shininess,1e-4)}function I(f,c){c.gradientMap&&(f.gradientMap.value=c.gradientMap)}function g(f,c){f.metalness.value=c.metalness,c.metalnessMap&&(f.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,f.metalnessMapTransform)),f.roughness.value=c.roughness,c.roughnessMap&&(f.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,f.roughnessMapTransform)),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)}function M(f,c,S){f.ior.value=c.ior,c.diffuseRoughness>0&&(f.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),c.sheen>0&&(f.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),f.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(f.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,f.sheenColorMapTransform)),c.sheenRoughnessMap&&(f.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,f.sheenRoughnessMapTransform))),c.clearcoat>0&&(f.clearcoat.value=c.clearcoat,f.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(f.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,f.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(f.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===xt&&f.clearcoatNormalScale.value.negate())),c.dispersion>0&&(f.dispersion.value=c.dispersion),c.retroreflectivity>0&&(f.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(f.iridescence.value=c.iridescence,f.iridescenceIOR.value=c.iridescenceIOR,f.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(f.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,f.iridescenceMapTransform)),c.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),c.transmission>0&&(f.transmission.value=c.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),c.transmissionMap&&(f.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,f.transmissionMapTransform)),f.thickness.value=c.thickness,c.thicknessMap&&(f.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=c.attenuationDistance,f.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(f.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(f.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=c.specularIntensity,f.specularColor.value.copy(c.specularColor),c.specularColorMap&&(f.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,f.specularColorMapTransform)),c.specularIntensityMap&&(f.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,f.specularIntensityMapTransform))}function R(f,c){c.matcap&&(f.matcap.value=c.matcap)}function B(f,c){const S=n.get(c).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:l}}function wd(e,n,t,i){let l={},s={};function d(S,N){const A=N.program;i.uniformBlockBinding(S,A,l[S.id])}function E(S,N){let A=l[S.id];A===void 0&&(R(S),A=x(S),l[S.id]=A,S.addEventListener("dispose",f));const L=N.program;i.updateUBOMapping(S,L);const m=n.render.frame;s[S.id]!==m&&(P(S),s[S.id]=m)}function x(S){const N=e.createBuffer(),A=S.__size,L=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,N),e.bufferData(e.UNIFORM_BUFFER,A,L),e.bindBuffer(e.UNIFORM_BUFFER,null),N}function P(S){const N=l[S.id],A=S.uniforms,L=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,N);for(let m=0,a=A.length;m<a;m++){const p=A[m];if(Array.isArray(p))for(let k=0,T=p.length;k<T;k++)y(p[k],m,k,L);else y(p,m,0,L)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function y(S,N,A,L){if(g(S,N,A,L)===!0){const m=S.__offset,a=S.value;if(Array.isArray(a)){let p=0;for(let k=0;k<a.length;k++){const T=a[k],O=B(T,!0);I(T,S.__data,p),p+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else I(a,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,m,S.__data)}}function I(S,N,A){typeof S=="number"||typeof S=="boolean"?N[A]=S:S.isMatrix3?(N[A]=S.elements[0],N[A+1]=S.elements[1],N[A+2]=S.elements[2],N[A+3]=0,N[A+4]=S.elements[3],N[A+5]=S.elements[4],N[A+6]=S.elements[5],N[A+7]=0,N[A+8]=S.elements[6],N[A+9]=S.elements[7],N[A+10]=S.elements[8],N[A+11]=0):ArrayBuffer.isView(S)?N.set(S.subarray(0,N.length-A),A):S.toArray(N,A)}function g(S,N,A,L){const m=S.value,a=N+"_"+A;if(Array.isArray(m)){L[a]===void 0&&(L[a]=[]);const p=L[a];let k=!1;for(let T=0;T<m.length;T++)M(m[T],p,T)===!0&&(k=!0);return k}return M(m,L,a)}function M(S,N,A){if(N[A]===void 0)return typeof S=="number"||typeof S=="boolean"?N[A]=S:ArrayBuffer.isView(S)?N[A]=S.slice():N[A]=S.clone(),!0;{const L=N[A];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return N[A]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(L.equals(S)===!1)return L.copy(S),!0}}return!1}function R(S){const N=S.uniforms;let A=0;const L=16;for(let a=0,p=N.length;a<p;a++){const k=Array.isArray(N[a])?N[a]:[N[a]];for(let T=0,O=k.length;T<O;T++){const Y=k[T],D=Array.isArray(Y.value)?Y.value:[Y.value],W=Array.isArray(N[a])||Array.isArray(Y.value);let Q=A;for(let G=0,J=D.length;G<J;G++){const K=D[G],te=B(K,W),Me=A%L,xe=Me%te.boundary,We=Me+xe;A+=xe,We!==0&&L-We<te.storage&&(A+=L-We),G===0&&(Q=A),A+=te.storage}const j=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new j((A-Q)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=Q}}const m=A%L;return m>0&&(A+=L-m),S.__size=A,S.__cache={},this}function B(S,N){const A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=16,A.storage=48):S.isMatrix4?(A.boundary=16,A.storage=64):S.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(A.boundary=16,A.storage=S.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",S),N===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function f(S){const N=S.target;N.removeEventListener("dispose",f),e.deleteBuffer(l[N.id]),delete l[N.id],delete s[N.id]}function c(){for(const S in l)e.deleteBuffer(l[S]);l={},s={}}return{bind:d,update:E,dispose:c}}const Ud=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nt=null;function Nd(){return Nt===null&&(Nt=new to(Ud,16,16,nn,Ht),Nt.name="DFG_LUT",Nt.minFilter=wt,Nt.magFilter=wt,Nt.wrapS=zn,Nt.wrapT=zn,Nt.generateMipmaps=!1,Nt.needsUpdate=!0),Nt}class qd{constructor(n={}){const{canvas:t=_r(),context:i=null,depth:l=!0,stencil:s=!1,alpha:d=!1,antialias:E=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:P=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:I=!1,reversedDepthBuffer:g=!1,outputBufferType:M=yt}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=d;const B=M,f=new Set([Ua,Na,Ia]),c=new Set([yt,qt,Cn,rn,ya,Oa]),S=new Uint32Array(4),N=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]};let L=null,m=null;const a=[],p=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let O=!1,Y=null,D=null,W=null,Q=null;this._outputColorSpace=gr;let j=0,G=0,J=null,K=-1,te=null;const Me=new Et,xe=new Et;let We=null;const X=new tt(0);let pe=0,ve=t.width,be=t.height,he=1,Ie=null,gt=null;const Pe=new Et(0,0,ve,be),Ke=new Et(0,0,ve,be);let $e=!1;const Oe=new Ra,ut=new Sr;let it=!1,Tt=!1;const je=new en,Pt=new ye,pt=new Et,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function At(){return J===null?he:1}let v=i;function bt(o,_){return t.getContext(o,_)}let Qe,Je,ae,ot,Re,Le,u,r,b,q,z,ne,re,H,V,ie,me,h,F,Z,ee,le,ce;try{const o={alpha:!0,depth:l,stencil:s,antialias:E,premultipliedAlpha:x,preserveDrawingBuffer:P,powerPreference:y,failIfMajorPerformanceCaveat:I};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vr}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",fe,!1),v===null){const _="webgl2";if(v=bt(_,o),v===null)throw bt(_)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(o){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),et("WebGLRenderer: "+o.message),o}function Ae(){Qe=new Oc(v),Qe.init(),ee=new Rd(v,Qe),Je=new Ac(v,Qe,n,ee),ae=new xd(v,Qe),Je.reversedDepthBuffer&&g&&ae.buffers.depth.setReversed(!0),D=v.createFramebuffer(),W=v.createFramebuffer(),Q=v.createFramebuffer(),ot=new Gc(v),Re=new ld,Le=new Td(v,Qe,ae,Re,Je,ee,ot),u=new yc(T),r=new Fo(v),le=new Tc(v,r),b=new Fc(v,r,ot,le),q=new Vc(v,b,r,le,ot),h=new Hc(v,Je,Le),V=new bc(Re),z=new sd(T,u,Qe,Je,le,V),ne=new Dd(T,Re),re=new fd,H=new _d(Qe),me=new xc(T,u,ae,q,R,x),ie=new Md(T,q,Je),ce=new wd(v,ot,Je,ae),F=new Rc(v,Qe,ot),Z=new Bc(v,Qe,ot),ot.programs=z.programs,T.capabilities=Je,T.extensions=Qe,T.properties=Re,T.renderLists=re,T.shadowMap=ie,T.state=ae,T.info=ot}B!==yt&&(k=new kc(B,t.width,t.height,E,l,s));const $=new Pd(T,v);this.xr=$,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const o=Qe.get("WEBGL_lose_context");o&&o.loseContext()},this.forceContextRestore=function(){const o=Qe.get("WEBGL_lose_context");o&&o.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(o){o===void 0||o===he||(he=o,this.setSize(ve,be,!1))},this.getSize=function(o){return o.set(ve,be)},this.setSize=function(o,_,U=!0){if($.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=o,be=_,t.width=Math.floor(o*he),t.height=Math.floor(_*he),U===!0&&(t.style.width=o+"px",t.style.height=_+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,o,_)},this.getDrawingBufferSize=function(o){return o.set(ve*he,be*he).floor()},this.setDrawingBufferSize=function(o,_,U){ve=o,be=_,he=U,t.width=Math.floor(o*U),t.height=Math.floor(_*U),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,o,_)},this.setEffects=function(o){if(B===yt){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(o){for(let _=0;_<o.length;_++)if(o[_].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(o||[])},this.getCurrentViewport=function(o){return o.copy(Me)},this.getViewport=function(o){return o.copy(Pe)},this.setViewport=function(o,_,U,C){o.isVector4?Pe.set(o.x,o.y,o.z,o.w):Pe.set(o,_,U,C),ae.viewport(Me.copy(Pe).multiplyScalar(At()).round())},this.getScissor=function(o){return o.copy(Ke)},this.setScissor=function(o,_,U,C){o.isVector4?Ke.set(o.x,o.y,o.z,o.w):Ke.set(o,_,U,C),ae.scissor(xe.copy(Ke).multiplyScalar(At()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(o){ae.setScissorTest($e=o)},this.setOpaqueSort=function(o){Ie=o},this.setTransparentSort=function(o){gt=o},this.getClearColor=function(o){return o.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(o=!0,_=!0,U=!0){let C=0;if(o){let w=!1;if(J!==null){const oe=J.texture.format;w=f.has(oe)}if(w){const oe=J.texture.type,_e=c.has(oe),se=me.getClearColor(),ue=me.getClearAlpha(),Te=se.r,Ce=se.g,Fe=se.b;_e?(S[0]=Te,S[1]=Ce,S[2]=Fe,S[3]=ue,v.clearBufferuiv(v.COLOR,0,S)):(N[0]=Te,N[1]=Ce,N[2]=Fe,N[3]=ue,v.clearBufferiv(v.COLOR,0,N))}else C|=v.COLOR_BUFFER_BIT}_&&(C|=v.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),U&&(C|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&v.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(o){o.setRenderer(this),Y=o},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),k!==null&&k.dispose(),me.dispose(),re.dispose(),H.dispose(),Le.dispose(),Re.dispose(),u.dispose(),q.dispose(),b.dispose(),le.dispose(),ce.dispose(),z.dispose(),$.dispose(),$.removeEventListener("sessionstart",ti),$.removeEventListener("sessionend",ni),zt.stop()};function De(o){o.preventDefault(),di("WebGLRenderer: Context Lost."),O=!0}function Ee(){di("WebGLRenderer: Context Restored."),O=!1;const o=ot.autoReset,_=ie.enabled,U=ie.autoUpdate,C=ie.needsUpdate,w=ie.type;Ae(),ot.autoReset=o,ie.enabled=_,ie.autoUpdate=U,ie.needsUpdate=C,ie.type=w}function fe(o){et("WebGLRenderer: A WebGL context could not be created. Reason: ",o.statusMessage)}function we(o){const _=o.target;_.removeEventListener("dispose",we),rt(_)}function rt(o){Lt(o),Re.remove(o)}function Lt(o){const _=Re.get(o).programs;_!==void 0&&(_.forEach(function(U){z.releaseProgram(U)}),(o.isShaderMaterial||o.isNodeMaterial)&&z.releaseShaderCache(o))}this.renderBufferDirect=function(o,_,U,C,w,oe){_===null&&(_=Mt);const _e=w.isMesh&&w.matrixWorld.determinantAffine()<0,se=pr(o,_,U,C,w);ae.setMaterial(C,_e);let ue=U.index,Te=1;if(C.wireframe===!0){if(ue=b.getWireframeAttribute(U),ue===void 0)return;Te=2}const Ce=U.drawRange,Fe=U.attributes.position;let Se=Ce.start*Te,Ne=(Ce.start+Ce.count)*Te;oe!==null&&(Se=Math.max(Se,oe.start*Te),Ne=Math.min(Ne,(oe.start+oe.count)*Te)),ue!==null?(Se=Math.max(Se,0),Ne=Math.min(Ne,ue.count)):Fe!=null&&(Se=Math.max(Se,0),Ne=Math.min(Ne,Fe.count));const at=Ne-Se;if(at<0||at===1/0)return;le.setup(w,C,se,U,ue);let Xe,ze=F;if(ue!==null&&(Xe=r.get(ue),ze=Z,ze.setIndex(Xe)),w.isMesh)C.wireframe===!0?(ae.setLineWidth(C.wireframeLinewidth*At()),ze.setMode(v.LINES)):ze.setMode(v.TRIANGLES);else if(w.isLine){let ht=C.linewidth;ht===void 0&&(ht=1),ae.setLineWidth(ht*At()),w.isLineSegments?ze.setMode(v.LINES):w.isLineLoop?ze.setMode(v.LINE_LOOP):ze.setMode(v.LINE_STRIP)}else w.isPoints?ze.setMode(v.POINTS):w.isSprite&&ze.setMode(v.TRIANGLES);if(w.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))ze.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const ht=w._multiDrawStarts,ge=w._multiDrawCounts,_t=w._multiDrawCount,He=ue?r.get(ue).bytesPerElement:1,Xt=Re.get(C).currentProgram.getUniforms();for(let mt=0;mt<_t;mt++)Xt.setValue(v,"_gl_DrawID",mt),ze.render(ht[mt]/He,ge[mt])}else if(w.isInstancedMesh)ze.renderInstances(Se,at,w.count);else if(U.isInstancedBufferGeometry){const ht=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,ge=Math.min(U.instanceCount,ht);ze.renderInstances(Se,at,ge)}else ze.render(Se,at)};function ei(o,_,U,C){Y!==null&&o.isNodeMaterial&&Y.setObject(C,o),it===!0&&V.setState(o,U,!1),o.transparent===!0&&o.side===Ft&&o.forceSinglePass===!1?(o.side=xt,o.needsUpdate=!0,cn(o,_,C),o.side=mn,o.needsUpdate=!0,cn(o,_,C),o.side=Ft):cn(o,_,C)}this.compile=function(o,_,U=null){U===null&&(U=o),Y!==null&&Y.renderStart(o,_,U),m=H.get(U),m.init(_),p.push(m),U.traverseVisible(function(w){w.isLight&&w.layers.test(_.layers)&&(m.pushLight(w),w.castShadow&&m.pushShadow(w))}),o!==U&&o.traverseVisible(function(w){w.isLight&&w.layers.test(_.layers)&&(m.pushLight(w),w.castShadow&&m.pushShadow(w))}),m.setupLights(),Y!==null&&Y.updateLights(m.state.lightsArray),Tt=this.localClippingEnabled,it=V.init(this.clippingPlanes,Tt),it===!0&&V.setGlobalState(this.clippingPlanes,_),Y!==null&&ie.render(m.state.shadowsArray,U,_);const C=new Set;return o.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const oe=w.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){const se=oe[_e];ei(se,U,_,w),C.add(se)}else ei(oe,U,_,w),C.add(oe)}),m=p.pop(),Y!==null&&Y.renderEnd(),C},this.compileAsync=function(o,_,U=null){const C=this.compile(o,_,U);return new Promise(w=>{function oe(){if(C.forEach(function(_e){const ue=Re.get(_e).currentProgram;(ue===void 0||ue.isReady())&&C.delete(_e)}),C.size===0){w(o);return}setTimeout(oe,10)}Qe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Un=null;function dr(o){Un&&Un(o)}function ti(){zt.stop()}function ni(){zt.start()}const zt=new Qa;zt.setAnimationLoop(dr),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(o){Un=o,$.setAnimationLoop(o),o===null?zt.stop():zt.start()},$.addEventListener("sessionstart",ti),$.addEventListener("sessionend",ni),this.render=function(o,_){if(_!==void 0&&_.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;Y!==null&&Y.renderStart(o,_);const U=$.enabled===!0&&$.isPresenting===!0,C=k!==null&&(J===null||U)&&k.begin(T,J);if(o.matrixWorldAutoUpdate===!0&&o.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(_),_=$.getCamera()),o.isScene===!0&&o.onBeforeRender(T,o,_,J),m=H.get(o,p.length),m.init(_),m.state.textureUnits=Le.getTextureUnits(),p.push(m),je.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),_.isArrayCamera?ut.setFromArrayCamera(_):Oe.setFromProjectionMatrix(je,ui,_.reversedDepth),Tt=this.localClippingEnabled,it=V.init(this.clippingPlanes,Tt),L=re.get(o,a.length),L.init(),a.push(L),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const _e=T.xr.getDepthSensingMesh();_e!==null&&Nn(_e,_,-1/0,T.sortObjects)}Nn(o,_,0,T.sortObjects),L.finish(),Y!==null&&Y.updateLights(m.state.lightsArray),T.sortObjects===!0&&L.sort(Ie,gt),Rt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Rt&&me.addToRenderList(L,o),this.info.autoReset===!0&&this.info.reset(),it===!0&&V.beginShadows();const w=m.state.shadowsArray;if(ie.render(w,o,_),it===!0&&V.endShadows(),(C&&k.hasRenderPass())===!1){const _e=L.opaque,se=L.transmissive;if(m.setupLights(),_.isArrayCamera){const ue=_.cameras;if(se.length>0)for(let Te=0,Ce=ue.length;Te<Ce;Te++){const Fe=ue[Te];ai(_e,se,o,Fe)}Rt&&me.render(o);for(let Te=0,Ce=ue.length;Te<Ce;Te++){const Fe=ue[Te];ii(L,o,Fe,Fe.viewport)}}else se.length>0&&ai(_e,se,o,_),Rt&&me.render(o),ii(L,o,_)}J!==null&&G===0&&(Le.updateMultisampleRenderTarget(J),Le.updateRenderTargetMipmap(J)),C&&k.end(T),o.isScene===!0&&o.onAfterRender(T,o,_),le.resetDefaultState(),K=-1,te=null,p.pop(),p.length>0?(m=p[p.length-1],Le.setTextureUnits(m.state.textureUnits),it===!0&&V.setGlobalState(T.clippingPlanes,m.state.camera)):m=null,a.pop(),a.length>0?L=a[a.length-1]:L=null,Y!==null&&Y.renderEnd()};function Nn(o,_,U,C){if(o.visible===!1)return;if(o.layers.test(_.layers)){if(o.isGroup)U=o.renderOrder;else if(o.isLOD)o.autoUpdate===!0&&o.update(_);else if(o.isLight)m.pushLight(o),o.castShadow&&m.pushShadow(o);else if(o.isSprite){const _e=_.isArrayCamera?ut:Oe;if(!o.frustumCulled||o.intersectsFrustum(_e)){C&&pt.setFromMatrixPosition(o.matrixWorld).applyMatrix4(je);const se=q.update(o),ue=o.material;ue.visible&&L.push(o,se,ue,U,pt.z,null,_)}}else if(o.isMesh||o.isLine||o.isPoints){const _e=_.isArrayCamera?ut:Oe;if(!o.frustumCulled||o.intersectsFrustum(_e)){const se=q.update(o),ue=o.material;if(C&&(o.boundingSphere!==void 0?(o.boundingSphere===null&&o.computeBoundingSphere(),pt.copy(o.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),pt.copy(se.boundingSphere.center)),pt.applyMatrix4(o.matrixWorld).applyMatrix4(je)),Array.isArray(ue)){const Te=se.groups;for(let Ce=0,Fe=Te.length;Ce<Fe;Ce++){const Se=Te[Ce],Ne=ue[Se.materialIndex];Ne&&Ne.visible&&L.push(o,se,Ne,U,pt.z,Se,_)}}else ue.visible&&L.push(o,se,ue,U,pt.z,null,_)}}}const oe=o.children;for(let _e=0,se=oe.length;_e<se;_e++)Nn(oe[_e],_,U,C)}function ii(o,_,U,C){const{opaque:w,transmissive:oe,transparent:_e}=o;m.setupLightsView(U),it===!0&&V.setGlobalState(T.clippingPlanes,U),C&&ae.viewport(Me.copy(C)),w.length>0&&gn(w,_,U),oe.length>0&&gn(oe,_,U),_e.length>0&&gn(_e,_,U),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function ai(o,_,U,C){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(m.state.transmissionRenderTarget[C.id]===void 0){const Se=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");m.state.transmissionRenderTarget[C.id]=new Ot(1,1,{generateMipmaps:!0,type:Se?Ht:yt,minFilter:hn,samples:Math.max(4,Je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const oe=m.state.transmissionRenderTarget[C.id],_e=C.viewport||Me;oe.setSize(_e.z*T.transmissionResolutionScale,_e.w*T.transmissionResolutionScale);const se=T.getRenderTarget(),ue=T.getActiveCubeFace(),Te=T.getActiveMipmapLevel();T.setRenderTarget(oe),T.getClearColor(X),pe=T.getClearAlpha(),pe<1&&T.setClearColor(16777215,.5),T.clear(),Rt&&me.render(U);const Ce=T.toneMapping;T.toneMapping=Gt;const Fe=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),m.setupLightsView(C),it===!0&&V.setGlobalState(T.clippingPlanes,C),gn(o,U,C),Le.updateMultisampleRenderTarget(oe),Le.updateRenderTargetMipmap(oe),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ne=0,at=_.length;Ne<at;Ne++){const Xe=_[Ne],{object:ze,geometry:ht,material:ge,group:_t}=Xe;if(ge.side===Ft&&ze.layers.test(C.layers)){const He=ge.side;ge.side=xt,ge.needsUpdate=!0,ri(ze,U,C,ht,ge,_t),ge.side=He,ge.needsUpdate=!0,Se=!0}}Se===!0&&(Le.updateMultisampleRenderTarget(oe),Le.updateRenderTargetMipmap(oe))}T.setRenderTarget(se,ue,Te),T.setClearColor(X,pe),Fe!==void 0&&(C.viewport=Fe),T.toneMapping=Ce}function gn(o,_,U){const C=_.isScene===!0?_.overrideMaterial:null;for(let w=0,oe=o.length;w<oe;w++){const _e=o[w],{object:se,geometry:ue,group:Te}=_e;let Ce=_e.material;Ce.allowOverride===!0&&C!==null&&(Ce=C),se.layers.test(U.layers)&&ri(se,_,U,ue,Ce,Te)}}function ri(o,_,U,C,w,oe){Y!==null&&w.isNodeMaterial&&Y.setObject(o,w),o.onBeforeRender(T,_,U,C,w,oe),o.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,o.matrixWorld),o.normalMatrix.getNormalMatrix(o.modelViewMatrix),w.onBeforeRender(T,_,U,C,o,oe),w.transparent===!0&&w.side===Ft&&w.forceSinglePass===!1?(w.side=xt,w.needsUpdate=!0,T.renderBufferDirect(U,_,C,w,o,oe),w.side=mn,w.needsUpdate=!0,T.renderBufferDirect(U,_,C,w,o,oe),w.side=Ft):T.renderBufferDirect(U,_,C,w,o,oe),o.onAfterRender(T,_,U,C,w,oe)}function oi(o){let _=0;for(const U of o)U.texture!==null&&_++;return _}function cn(o,_,U){_.isScene!==!0&&(_=Mt);const C=Re.get(o),w=m.state.lights,oe=m.state.shadowsArray,_e=w.state.version,se=z.getParameters(o,w.state,oe,_,U,m.state.lightProbeGridArray),ue=z.getProgramCacheKey(se);let Te=C.programs;C.environment=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?_.environment:null,C.fog=_.fog;const Ce=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap;C.envMap=u.get(o.envMap||C.environment,Ce),C.envMapRotation=C.environment!==null&&o.envMap===null?_.environmentRotation:o.envMapRotation,Te===void 0&&(o.addEventListener("dispose",we),Te=new Map,C.programs=Te,C.programVariants=new Map);let Fe=Te.get(ue);if(Fe!==void 0){if(C.currentProgram===Fe&&C.lightsStateVersion===_e)return li(o,se),Fe}else se.uniforms=z.getUniforms(o),Y!==null&&o.isNodeMaterial&&Y.build(o,U,se),o.onBeforeCompile(se,T),Fe=z.acquireProgram(se,ue),Te.set(ue,Fe),C.uniforms=se.uniforms;const Se=C.uniforms;return(!o.isShaderMaterial&&!o.isRawShaderMaterial||o.clipping===!0)&&(Se.clippingPlanes=V.uniform),li(o,se),C.needsLights=mr(o),C.lightsStateVersion=_e,C.needsLights&&(Se.ambientLightColor.value=w.state.ambient,Se.sunLights.value=w.state.sun,Se.sunLightShadows.value=w.state.sunShadow,Se.directionalLights.value=w.state.directional,Se.directionalLightShadows.value=w.state.directionalShadow,Se.spotLights.value=w.state.spot,Se.spotLightShadows.value=w.state.spotShadow,Se.rectAreaLights.value=w.state.rectArea,Se.ltc_1.value=w.state.rectAreaLTC1,Se.ltc_2.value=w.state.rectAreaLTC2,Se.pointLights.value=w.state.point,Se.pointLightShadows.value=w.state.pointShadow,Se.hemisphereLights.value=w.state.hemi,Se.sunShadowMatrix.value=w.state.sunShadowMatrix,Se.sunShadowCascade.value=w.state.sunShadowCascade,Se.directionalShadowMatrix.value=w.state.directionalShadowMatrix,Se.spotLightMatrix.value=w.state.spotLightMatrix,Se.spotLightMap.value=w.state.spotLightMap,Se.pointShadowMatrix.value=w.state.pointShadowMatrix),C.numLightProbeGrids=oi(m.state.lightProbeGridArray),C.currentProgram=Fe,C.uniformsList=null,Fe}function ur(o,_,U,C,w){const oe=Re.get(o),_e=oe.currentProgram.id+","+C+","+w;let se=oe.programVariants.get(_e);return se===void 0?(se=cn(o,_,U),oe.programVariants.set(_e,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=C,oe.toneMapping=w),se}function si(o){if(o.uniformsList===null){const _=o.currentProgram.getUniforms();o.uniformsList=bn.seqWithValue(_.seq,o.uniforms)}return o.uniformsList}function li(o,_){const U=Re.get(o);U.outputColorSpace=_.outputColorSpace,U.batching=_.batching,U.batchingColor=_.batchingColor,U.instancing=_.instancing,U.instancingColor=_.instancingColor,U.instancingMorph=_.instancingMorph,U.skinning=_.skinning,U.morphTargets=_.morphTargets,U.morphNormals=_.morphNormals,U.morphColors=_.morphColors,U.morphTargetsCount=_.morphTargetsCount,U.numClippingPlanes=_.numClippingPlanes,U.numIntersection=_.numClipIntersection,U.vertexAlphas=_.vertexAlphas,U.vertexTangents=_.vertexTangents,U.toneMapping=_.toneMapping}function pr(o,_,U,C,w){_.isScene!==!0&&(_=Mt),Le.resetTextureUnits();const oe=_.fog,_e=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?_.environment:null,se=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:nt.workingColorSpace,ue=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,Te=u.get(C.envMap||_e,ue),Ce=C.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,Fe=!!U.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),Se=!!U.morphAttributes.position,Ne=!!U.morphAttributes.normal,at=!!U.morphAttributes.color;let Xe=Gt;C.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Xe=T.toneMapping);const ze=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ht=ze!==void 0?ze.length:0,ge=Re.get(C),_t=m.state.lights;if(it===!0&&(Tt===!0||o!==te)){const qe=o===te&&C.id===K;V.setState(C,o,qe)}let He=!1,Xt=!1;C.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==_t.state.version||w.isBatchedMesh&&ge.batching===!1||!w.isBatchedMesh&&ge.batching===!0||w.isBatchedMesh&&ge.batchingColor===!0&&w._colorsTexture===null||w.isBatchedMesh&&ge.batchingColor===!1&&w._colorsTexture!==null||w.isInstancedMesh&&ge.instancing===!1||!w.isInstancedMesh&&ge.instancing===!0||w.isSkinnedMesh&&ge.skinning===!1||!w.isSkinnedMesh&&ge.skinning===!0||w.isInstancedMesh&&ge.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&ge.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&ge.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&ge.instancingMorph===!1&&w.morphTexture!==null||ge.envMap!==Te||C.fog===!0&&ge.fog!==oe||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==V.numPlanes||ge.numIntersection!==V.numIntersection)||ge.vertexAlphas!==Ce||ge.vertexTangents!==Fe||ge.morphTargets!==Se||ge.morphNormals!==Ne||ge.morphColors!==at||ge.morphTargetsCount!==ht||ge.numLightProbeGrids!==oi(m.state.lightProbeGridArray)?He=!0:(ge.outputColorSpace!==se||ge.toneMapping!==Xe)&&(Xt=!0):(He=!0,ge.__version=C.version);let mt=ge.currentProgram;(He===!0||Xt===!0)&&(mt=Xt===!0?ur(C,_,w,se,Xe):cn(C,_,w),Y&&C.isNodeMaterial&&Y.onUpdateProgram(C,mt,ge));let vn=!1,Vt=!1,Yt=!1;const Ge=mt.getUniforms(),dt=ge.uniforms;if(ae.useProgram(mt.program)&&(vn=!0,Vt=!0,Yt=!0),C.id!==K&&(K=C.id,Vt=!0),vn||te!==o){ae.buffers.depth.getReversed()&&o.reversedDepth!==!0&&(o._reversedDepth=!0,o.updateProjectionMatrix()),Ge.setValue(v,"projectionMatrix",o.projectionMatrix),Ge.setValue(v,"viewMatrix",o.matrixWorldInverse);const st=Ge.map.cameraPosition;st!==void 0&&st.setValue(v,Pt.setFromMatrixPosition(o.matrixWorld)),Je.logarithmicDepthBuffer&&Ge.setValue(v,"logDepthBufFC",2/(Math.log(o.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Ge.setValue(v,"isOrthographic",o.isOrthographicCamera===!0),te!==o&&(te=o,Vt=!0,Yt=!0)}if(ge.needsLights&&(_t.state.sunShadowMap.length>0&&Ge.setValue(v,"sunShadowMap",_t.state.sunShadowMap,Le),_t.state.directionalShadowMap.length>0&&Ge.setValue(v,"directionalShadowMap",_t.state.directionalShadowMap,Le),_t.state.spotShadowMap.length>0&&Ge.setValue(v,"spotShadowMap",_t.state.spotShadowMap,Le),_t.state.pointShadowMap.length>0&&Ge.setValue(v,"pointShadowMap",_t.state.pointShadowMap,Le)),w.isSkinnedMesh){Ge.setOptional(v,w,"bindMatrix"),Ge.setOptional(v,w,"bindMatrixInverse");const qe=w.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Ge.setValue(v,"boneTexture",qe.boneTexture,Le))}w.isBatchedMesh&&(Ge.setOptional(v,w,"batchingTexture"),Ge.setValue(v,"batchingTexture",w._matricesTexture,Le),Ge.setOptional(v,w,"batchingIdTexture"),Ge.setValue(v,"batchingIdTexture",w._indirectTexture,Le),Ge.setOptional(v,w,"batchingColorTexture"),w._colorsTexture!==null&&Ge.setValue(v,"batchingColorTexture",w._colorsTexture,Le));const Dt=U.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&h.update(w,U,mt),(Vt||ge.receiveShadow!==w.receiveShadow)&&(ge.receiveShadow=w.receiveShadow,Ge.setValue(v,"receiveShadow",w.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&_.environment!==null&&(dt.envMapIntensity.value=_.environmentIntensity),dt.dfgLUT!==void 0&&(dt.dfgLUT.value=Nd()),Vt){if(Ge.setValue(v,"toneMappingExposure",T.toneMappingExposure),ge.needsLights&&hr(dt,Yt),oe&&C.fog===!0&&ne.refreshFogUniforms(dt,oe),ne.refreshMaterialUniforms(dt,C,he,be,m.state.transmissionRenderTarget[o.id]),ge.needsLights&&ge.numLightProbeGrids>0){const qe=A;let st=0;for(const Ut of m.state.lightProbeGridArray)Ut.texture!==null&&(qe.textures[st]=Ut.texture,qe.min[st]=Ut.boundingBox.min,qe.max[st]=Ut.boundingBox.max,qe.resolution[st]=Ut.resolution,qe.intensity[st]=Ut.intensity,st++);for(const Ut in qe)qe[Ut].length=st;dt.probesSH.value=qe.textures,dt.probesMin.value=qe.min,dt.probesMax.value=qe.max,dt.probesResolution.value=qe.resolution,dt.probesIntensity.value=qe.intensity}bn.upload(v,si(ge),dt,Le)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(bn.upload(v,si(ge),dt,Le),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Ge.setValue(v,"center",w.center),Ge.setValue(v,"modelViewMatrix",w.modelViewMatrix),Ge.setValue(v,"normalMatrix",w.normalMatrix),Ge.setValue(v,"modelMatrix",w.matrixWorld),C.uniformsGroups!==void 0){const qe=C.uniformsGroups;for(let st=0,Ut=qe.length;st<Ut;st++){const fi=qe[st];ce.update(fi,mt),ce.bind(fi,mt)}}return mt}function hr(o,_){o.ambientLightColor.needsUpdate=_,o.sunLights.needsUpdate=_,o.sunLightShadows.needsUpdate=_,o.directionalLights.needsUpdate=_,o.directionalLightShadows.needsUpdate=_,o.pointLights.needsUpdate=_,o.pointLightShadows.needsUpdate=_,o.spotLights.needsUpdate=_,o.spotLightShadows.needsUpdate=_,o.rectAreaLights.needsUpdate=_,o.hemisphereLights.needsUpdate=_}function mr(o){return o.isMeshLambertMaterial||o.isMeshToonMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isShadowMaterial||o.isShaderMaterial&&o.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(o,_,U){const C=Re.get(o);C.__autoAllocateDepthBuffer=o.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),Re.get(o.texture).__webglTexture=_,Re.get(o.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:U,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(o,_){const U=Re.get(o);U.__webglFramebuffer=_,U.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(o,_=0,U=0){J=o,j=_,G=U;let C=null,w=!1,oe=!1;if(o){const se=Re.get(o);if(se.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(v.FRAMEBUFFER,se.__webglFramebuffer),Me.copy(o.viewport),xe.copy(o.scissor),We=o.scissorTest,ae.viewport(Me),ae.scissor(xe),ae.setScissorTest(We),K=-1;return}else if(se.__webglFramebuffer===void 0)Le.setupRenderTarget(o);else if(se.__hasExternalTextures)Le.rebindTextures(o,Re.get(o.texture).__webglTexture,Re.get(o.depthTexture).__webglTexture);else if(o.depthBuffer){const Ce=o.depthTexture;if(se.__boundDepthTexture!==Ce){if(Ce!==null&&Re.has(Ce)&&(o.width!==Ce.image.width||o.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(o)}}const ue=o.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(oe=!0);const Te=Re.get(o).__webglFramebuffer;o.isWebGLCubeRenderTarget?(Array.isArray(Te[_])?C=Te[_][U]:C=Te[_],w=!0):o.samples>0&&Le.useMultisampledRTT(o)===!1?C=Re.get(o).__webglMultisampledFramebuffer:Array.isArray(Te)?C=Te[U]:C=Te,Me.copy(o.viewport),xe.copy(o.scissor),We=o.scissorTest}else Me.copy(Pe).multiplyScalar(he).round(),xe.copy(Ke).multiplyScalar(he).round(),We=$e;if(U!==0&&(C=D),ae.bindFramebuffer(v.FRAMEBUFFER,C)&&ae.drawBuffers(o,C),ae.viewport(Me),ae.scissor(xe),ae.setScissorTest(We),w){const se=Re.get(o.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+_,se.__webglTexture,U)}else if(oe){const se=_;for(let ue=0;ue<o.textures.length;ue++){const Te=Re.get(o.textures[ue]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+ue,Te.__webglTexture,U,se)}}else if(o!==null&&U!==0){const se=Re.get(o.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,se.__webglTexture,U)}K=-1};function ci(o){const _=Re.get(o);return(_.__readFormat!==o.format||_.__readType!==o.type)&&(_.__readFormat=o.format,_.__readType=o.type,_.__formatReadable=Je.textureFormatReadable(o.format),_.__typeReadable=Je.textureTypeReadable(o.type)),_}this.readRenderTargetPixels=function(o,_,U,C,w,oe,_e,se=0){if(!(o&&o.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Re.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&_e!==void 0&&(ue=ue[_e]),Array.isArray(ue)&&(ue=ue[0]),ue){const Te=ae.getBoundFramebuffer(v.READ_FRAMEBUFFER);ae.bindFramebuffer(v.READ_FRAMEBUFFER,ue);try{const Ce=o.textures[se],Fe=Ce.format,Se=Ce.type;o.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+se);const Ne=ci(Ce);if(Ne.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=o.width-C&&U>=0&&U<=o.height-w&&v.readPixels(_,U,C,w,ee.convert(Fe),ee.convert(Se),oe)}finally{ae.bindFramebuffer(v.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(o,_,U,C,w,oe,_e,se=0){if(!(o&&o.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Re.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&_e!==void 0&&(ue=ue[_e]),Array.isArray(ue)&&(ue=ue[0]),ue)if(_>=0&&_<=o.width-C&&U>=0&&U<=o.height-w){const Te=ae.getBoundFramebuffer(v.READ_FRAMEBUFFER);ae.bindFramebuffer(v.READ_FRAMEBUFFER,ue);const Ce=o.textures[se],Fe=Ce.format,Se=Ce.type;o.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+se);const Ne=ci(Ce);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,at),v.bufferData(v.PIXEL_PACK_BUFFER,oe.byteLength,v.STREAM_READ),v.readPixels(_,U,C,w,ee.convert(Fe),ee.convert(Se),0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(v.READ_FRAMEBUFFER,Te);const Xe=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Er(v,Xe,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,at),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,oe),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),v.deleteBuffer(at),v.deleteSync(Xe),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(o,_=null,U=0){const C=Math.pow(2,-U),w=Math.floor(o.image.width*C),oe=Math.floor(o.image.height*C),_e=_!==null?_.x:0,se=_!==null?_.y:0;Le.setTexture2D(o,0),ae.activeTexture(v.TEXTURE0),v.copyTexSubImage2D(v.TEXTURE_2D,U,0,0,_e,se,w,oe),ae.unbindTexture()},this.copyTextureToTexture=function(o,_,U=null,C=null,w=0,oe=0){let _e,se,ue,Te,Ce,Fe,Se,Ne,at;const Xe=o.isCompressedTexture?o.mipmaps[oe]:o.image;if(U!==null)_e=U.max.x-U.min.x,se=U.max.y-U.min.y,ue=U.isBox3?U.max.z-U.min.z:1,Te=U.min.x,Ce=U.min.y,Fe=U.isBox3?U.min.z:0;else{const Ge=Math.pow(2,-w);_e=Math.floor(o.width*Ge),se=Math.floor(o.height*Ge),o.isDataArrayTexture?ue=Xe.depth:o.isData3DTexture?ue=Math.floor(Xe.depth*Ge):ue=1,Te=0,Ce=0,Fe=0}C!==null?(Se=C.x,Ne=C.y,at=C.z):(Se=0,Ne=0,at=0);const ze=ee.convert(_.format),ht=ee.convert(_.type);let ge;_.isData3DTexture?(Le.setTexture3D(_,0),ge=v.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(Le.setTexture2DArray(_,0),ge=v.TEXTURE_2D_ARRAY):(Le.setTexture2D(_,0),ge=v.TEXTURE_2D),ae.activeTexture(v.TEXTURE0),ae.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,_.flipY),ae.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),ae.pixelStorei(v.UNPACK_ALIGNMENT,_.unpackAlignment);const _t=ae.getParameter(v.UNPACK_ROW_LENGTH),He=ae.getParameter(v.UNPACK_IMAGE_HEIGHT),Xt=ae.getParameter(v.UNPACK_SKIP_PIXELS),mt=ae.getParameter(v.UNPACK_SKIP_ROWS),vn=ae.getParameter(v.UNPACK_SKIP_IMAGES);ae.pixelStorei(v.UNPACK_ROW_LENGTH,Xe.width),ae.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Xe.height),ae.pixelStorei(v.UNPACK_SKIP_PIXELS,Te),ae.pixelStorei(v.UNPACK_SKIP_ROWS,Ce),ae.pixelStorei(v.UNPACK_SKIP_IMAGES,Fe);const Vt=o.isDataArrayTexture||o.isData3DTexture,Yt=_.isDataArrayTexture||_.isData3DTexture;if(o.isDepthTexture){const Ge=Re.get(o),dt=Re.get(_),Dt=Re.get(Ge.__renderTarget),qe=Re.get(dt.__renderTarget);ae.bindFramebuffer(v.READ_FRAMEBUFFER,Dt.__webglFramebuffer),ae.bindFramebuffer(v.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let st=0;st<ue;st++)Vt&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Re.get(o).__webglTexture,w,Fe+st),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Re.get(_).__webglTexture,oe,at+st)),v.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ne,Se+_e,Ne+se,v.DEPTH_BUFFER_BIT,v.NEAREST);ae.bindFramebuffer(v.READ_FRAMEBUFFER,null),ae.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(w!==0||o.isRenderTargetTexture||Re.has(o)){const Ge=Re.get(o),dt=Re.get(_);ae.bindFramebuffer(v.READ_FRAMEBUFFER,W),ae.bindFramebuffer(v.DRAW_FRAMEBUFFER,Q);for(let Dt=0;Dt<ue;Dt++)Vt?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Ge.__webglTexture,w,Fe+Dt):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ge.__webglTexture,w),Yt?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,dt.__webglTexture,oe,at+Dt):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,dt.__webglTexture,oe),w!==0?v.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ne,Se+_e,Ne+se,v.COLOR_BUFFER_BIT,v.NEAREST):Yt?v.copyTexSubImage3D(ge,oe,Se,Ne,at+Dt,Te,Ce,_e,se):v.copyTexSubImage2D(ge,oe,Se,Ne,Te,Ce,_e,se);ae.bindFramebuffer(v.READ_FRAMEBUFFER,null),ae.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else Yt?o.isDataTexture||o.isData3DTexture?v.texSubImage3D(ge,oe,Se,Ne,at,_e,se,ue,ze,ht,Xe.data):_.isCompressedArrayTexture?v.compressedTexSubImage3D(ge,oe,Se,Ne,at,Xe.width,Xe.height,ue,ze,Xe.data):v.texSubImage3D(ge,oe,Se,Ne,at,_e,se,ue,ze,ht,Xe):o.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,oe,Se,Ne,_e,se,ze,ht,Xe.data):o.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,oe,Se,Ne,Xe.width,Xe.height,ze,Xe.data):v.texSubImage2D(v.TEXTURE_2D,oe,Se,Ne,_e,se,ze,ht,Xe);ae.pixelStorei(v.UNPACK_ROW_LENGTH,_t),ae.pixelStorei(v.UNPACK_IMAGE_HEIGHT,He),ae.pixelStorei(v.UNPACK_SKIP_PIXELS,Xt),ae.pixelStorei(v.UNPACK_SKIP_ROWS,mt),ae.pixelStorei(v.UNPACK_SKIP_IMAGES,vn),oe===0&&_.generateMipmaps===!0&&_.mipmapsAutoUpdate===!0&&v.generateMipmap(ge),ae.unbindTexture()},this.initRenderTarget=function(o){Re.get(o).__webglFramebuffer===void 0&&Le.setupRenderTarget(o)},this.initTexture=function(o){o.isCubeTexture?Le.setTextureCube(o,0):o.isData3DTexture?Le.setTexture3D(o,0):o.isDataArrayTexture||o.isCompressedArrayTexture?Le.setTexture2DArray(o,0):Le.setTexture2D(o,0),ae.unbindTexture()},this.resetState=function(){j=0,G=0,J=null,ae.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(n),t.unpackColorSpace=nt._getUnpackColorSpace()}}const xa={type:"change"},Jn={type:"start"},fr={type:"end"},Mn=new yo,Ta=new wa,Id=Math.cos(70*Oo.DEG2RAD),lt=new ye,vt=2*Math.PI,Ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kn=1e-6;class Zd extends Io{constructor(n,t=null){super(n,t),this.state=Ve.NONE,this.target=new ye,this.cursor=new ye,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jt.ROTATE,MIDDLE:Jt.DOLLY,RIGHT:Jt.PAN},this.touches={ONE:jt.ROTATE,TWO:jt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new ye,this._lastQuaternion=new Ji,this._lastTargetPosition=new ye,this._quat=new Ji().setFromUnitVectors(n.up,new ye(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ea,this._sphericalDelta=new ea,this._scale=1,this._panOffset=new ye,this._rotateStart=new Ze,this._rotateEnd=new Ze,this._rotateDelta=new Ze,this._panStart=new Ze,this._panEnd=new Ze,this._panDelta=new Ze,this._dollyStart=new Ze,this._dollyEnd=new Ze,this._dollyDelta=new Ze,this._dollyDirection=new ye,this._mouse=new Ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Od.bind(this),this._onPointerDown=yd.bind(this),this._onPointerUp=Fd.bind(this),this._onContextMenu=zd.bind(this),this._onMouseWheel=Hd.bind(this),this._onKeyDown=Vd.bind(this),this._onTouchStart=Wd.bind(this),this._onTouchMove=kd.bind(this),this._onMouseDown=Bd.bind(this),this._onMouseMove=Gd.bind(this),this._interceptControlDown=Xd.bind(this),this._interceptControlUp=Yd.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(n){this._cursorStyle=n,n==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(xa),this.update(),this.state=Ve.NONE}pan(n,t){this._pan(n,t),this.update()}dollyIn(n){this._dollyIn(n),this.update()}dollyOut(n){this._dollyOut(n),this.update()}rotateLeft(n){this._rotateLeft(n),this.update()}rotateUp(n){this._rotateUp(n),this.update()}update(n=null){const t=this.object.position;lt.copy(t).sub(this.target),lt.applyQuaternion(this._quat),this._spherical.setFromVector3(lt),this.autoRotate&&this.state===Ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(i)&&isFinite(l)&&(i<-Math.PI?i+=vt:i>Math.PI&&(i-=vt),l<-Math.PI?l+=vt:l>Math.PI&&(l-=vt),i<=l?this._spherical.theta=Math.max(i,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+l)/2?Math.max(i,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=d!=this._spherical.radius}if(lt.setFromSpherical(this._spherical),lt.applyQuaternion(this._quatInverse),t.copy(this.target).add(lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const E=lt.length();d=this._clampDistance(E*this._scale);const x=E-d;this.object.position.addScaledVector(this._dollyDirection,x),this.object.updateMatrixWorld(),s=!!x}else if(this.object.isOrthographicCamera){const E=new ye(this._mouse.x,this._mouse.y,0);E.unproject(this.object);const x=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=x!==this.object.zoom;const P=new ye(this._mouse.x,this._mouse.y,0);P.unproject(this.object),this.object.position.sub(P).add(E),this.object.updateMatrixWorld(),d=lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(Mn.origin.copy(this.object.position),Mn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mn.direction))<Id?this.object.lookAt(this.target):(Ta.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mn.intersectPlane(Ta,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>kn||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kn||this._lastTargetPosition.distanceToSquared(this.target)>kn?(this.dispatchEvent(xa),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?vt/60*this.autoRotateSpeed*n:vt/60/60*this.autoRotateSpeed}_getZoomScale(n){const t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){lt.setFromMatrixColumn(t,0),lt.multiplyScalar(-n),this._panOffset.add(lt)}_panUp(n,t){this.screenSpacePanning===!0?lt.setFromMatrixColumn(t,1):(lt.setFromMatrixColumn(t,0),lt.crossVectors(this.object.up,lt)),lt.multiplyScalar(n),this._panOffset.add(lt)}_pan(n,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;lt.copy(l).sub(this.target);let s=lt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),l=n-i.left,s=t-i.top,d=i.width,E=i.height;this._mouse.x=l/d*2-1,this._mouse.y=-(s/E)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientY),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(vt*this._rotateDelta.x/t.clientHeight),this._rotateUp(vt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),l=.5*(n.pageY+t.y);this._rotateStart.set(i,l)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),l=.5*(n.pageY+t.y);this._panStart.set(i,l)}}_handleTouchStartDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,l=n.pageY-t.y,s=Math.sqrt(i*i+l*l);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),l=.5*(n.pageX+i.x),s=.5*(n.pageY+i.y);this._rotateEnd.set(l,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(vt*this._rotateDelta.x/t.clientHeight),this._rotateUp(vt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),l=.5*(n.pageY+t.y);this._panEnd.set(i,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,l=n.pageY-t.y,s=Math.sqrt(i*i+l*l);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(n.pageX+t.x)*.5,E=(n.pageY+t.y)*.5;this._updateZoomParameters(d,E)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new Ze,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){const t=n.deltaMode,i={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function yd(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Od(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Fd(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fr),this.state=Ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function Bd(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case Jt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Ve.DOLLY;break;case Jt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ve.ROTATE}break;case Jt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ve.PAN}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(Jn)}function Gd(e){switch(this.state){case Ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Hd(e){this.enabled===!1||this.enableZoom===!1||this.state!==Ve.NONE||(e.preventDefault(),this.dispatchEvent(Jn),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(fr))}function Vd(e){this.enabled!==!1&&this._handleKeyDown(e)}function Wd(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case jt.ROTATE:if(this.enableRotate===!1){this.state=Ve.NONE;break}this._handleTouchStartRotate(e),this.state=Ve.TOUCH_ROTATE;break;case jt.PAN:if(this.enablePan===!1){this.state=Ve.NONE;break}this._handleTouchStartPan(e),this.state=Ve.TOUCH_PAN;break;default:this.state=Ve.NONE}break;case 2:switch(this.touches.TWO){case jt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Ve.TOUCH_DOLLY_PAN;break;case jt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Ve.TOUCH_DOLLY_ROTATE;break;default:this.state=Ve.NONE}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(Jn)}function kd(e){switch(this._trackPointer(e),this.state){case Ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Ve.NONE}}function zd(e){this.enabled!==!1&&e.preventDefault()}function Xd(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yd(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}export{Zd as O,qd as W};
