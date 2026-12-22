import { _isFirebaseServerApp as e, getApp as i, _getProvider, _removeServiceInstance as s, _registerComponent as V, registerVersion as R, SDK_VERSION as M } from "./firebase-app.js";
const stringToByteArray$1 = function(e2) {
  const i2 = [];
  let s2 = 0;
  for (let V2 = 0; V2 < e2.length; V2++) {
    let R2 = e2.charCodeAt(V2);
    R2 < 128 ? i2[s2++] = R2 : R2 < 2048 ? (i2[s2++] = R2 >> 6 | 192, i2[s2++] = 63 & R2 | 128) : 55296 == (64512 & R2) && V2 + 1 < e2.length && 56320 == (64512 & e2.charCodeAt(V2 + 1)) ? (R2 = 65536 + ((1023 & R2) << 10) + (1023 & e2.charCodeAt(++V2)), i2[s2++] = R2 >> 18 | 240, i2[s2++] = R2 >> 12 & 63 | 128, i2[s2++] = R2 >> 6 & 63 | 128, i2[s2++] = 63 & R2 | 128) : (i2[s2++] = R2 >> 12 | 224, i2[s2++] = R2 >> 6 & 63 | 128, i2[s2++] = 63 & R2 | 128);
  }
  return i2;
}, Q = { byteToCharMap_: null, charToByteMap_: null, byteToCharMapWebSafe_: null, charToByteMapWebSafe_: null, ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", get ENCODED_VALS() {
  return this.ENCODED_VALS_BASE + "+/=";
}, get ENCODED_VALS_WEBSAFE() {
  return this.ENCODED_VALS_BASE + "-_.";
}, HAS_NATIVE_SUPPORT: "function" == typeof atob, encodeByteArray(e2, i2) {
  if (!Array.isArray(e2)) throw Error("encodeByteArray takes an array as a parameter");
  this.init_();
  const s2 = i2 ? this.byteToCharMapWebSafe_ : this.byteToCharMap_, V2 = [];
  for (let i3 = 0; i3 < e2.length; i3 += 3) {
    const R2 = e2[i3], M2 = i3 + 1 < e2.length, Q2 = M2 ? e2[i3 + 1] : 0, L2 = i3 + 2 < e2.length, U2 = L2 ? e2[i3 + 2] : 0, K2 = R2 >> 2, X2 = (3 & R2) << 4 | Q2 >> 4;
    let Z2 = (15 & Q2) << 2 | U2 >> 6, ee2 = 63 & U2;
    L2 || (ee2 = 64, M2 || (Z2 = 64)), V2.push(s2[K2], s2[X2], s2[Z2], s2[ee2]);
  }
  return V2.join("");
}, encodeString(e2, i2) {
  return this.HAS_NATIVE_SUPPORT && !i2 ? btoa(e2) : this.encodeByteArray(stringToByteArray$1(e2), i2);
}, decodeString(e2, i2) {
  return this.HAS_NATIVE_SUPPORT && !i2 ? atob(e2) : (function(e3) {
    const i3 = [];
    let s2 = 0, V2 = 0;
    for (; s2 < e3.length; ) {
      const R2 = e3[s2++];
      if (R2 < 128) i3[V2++] = String.fromCharCode(R2);
      else if (R2 > 191 && R2 < 224) {
        const M2 = e3[s2++];
        i3[V2++] = String.fromCharCode((31 & R2) << 6 | 63 & M2);
      } else if (R2 > 239 && R2 < 365) {
        const M2 = ((7 & R2) << 18 | (63 & e3[s2++]) << 12 | (63 & e3[s2++]) << 6 | 63 & e3[s2++]) - 65536;
        i3[V2++] = String.fromCharCode(55296 + (M2 >> 10)), i3[V2++] = String.fromCharCode(56320 + (1023 & M2));
      } else {
        const M2 = e3[s2++], Q2 = e3[s2++];
        i3[V2++] = String.fromCharCode((15 & R2) << 12 | (63 & M2) << 6 | 63 & Q2);
      }
    }
    return i3.join("");
  })(this.decodeStringToByteArray(e2, i2));
}, decodeStringToByteArray(e2, i2) {
  this.init_();
  const s2 = i2 ? this.charToByteMapWebSafe_ : this.charToByteMap_, V2 = [];
  for (let i3 = 0; i3 < e2.length; ) {
    const R2 = s2[e2.charAt(i3++)], M2 = i3 < e2.length ? s2[e2.charAt(i3)] : 0;
    ++i3;
    const Q2 = i3 < e2.length ? s2[e2.charAt(i3)] : 64;
    ++i3;
    const L2 = i3 < e2.length ? s2[e2.charAt(i3)] : 64;
    if (++i3, null == R2 || null == M2 || null == Q2 || null == L2) throw new DecodeBase64StringError();
    const U2 = R2 << 2 | M2 >> 4;
    if (V2.push(U2), 64 !== Q2) {
      const e3 = M2 << 4 & 240 | Q2 >> 2;
      if (V2.push(e3), 64 !== L2) {
        const e4 = Q2 << 6 & 192 | L2;
        V2.push(e4);
      }
    }
  }
  return V2;
}, init_() {
  if (!this.byteToCharMap_) {
    this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
    for (let e2 = 0; e2 < this.ENCODED_VALS.length; e2++) this.byteToCharMap_[e2] = this.ENCODED_VALS.charAt(e2), this.charToByteMap_[this.byteToCharMap_[e2]] = e2, this.byteToCharMapWebSafe_[e2] = this.ENCODED_VALS_WEBSAFE.charAt(e2), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e2]] = e2, e2 >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e2)] = e2, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e2)] = e2);
  }
} };
class DecodeBase64StringError extends Error {
  constructor() {
    super(...arguments), this.name = "DecodeBase64StringError";
  }
}
const base64urlEncodeWithoutPadding = function(e2) {
  return (function(e3) {
    const i2 = stringToByteArray$1(e3);
    return Q.encodeByteArray(i2, true);
  })(e2).replace(/\./g, "");
};
const getDefaultsFromGlobal = () => (function getGlobal() {
  if ("undefined" != typeof self) return self;
  if ("undefined" != typeof window) return window;
  if ("undefined" != typeof global) return global;
  throw new Error("Unable to locate global object.");
})().__FIREBASE_DEFAULTS__, L = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i, U = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i, K = /* @__PURE__ */ new Set();
function warnAboutCookieOnce(e2) {
  K.has(e2) || (K.add(e2), console.warn(`[@firebase/util] ${e2}`));
}
function isLoopbackHostWithPort(e2) {
  if ("string" != typeof e2) return false;
  const i2 = U.exec(e2);
  if (!i2) return false;
  const s2 = Number(i2[1]);
  return s2 >= 1 && s2 <= 65535;
}
const getDefaultsFromCookie = () => {
  if ("undefined" == typeof document) return;
  let e2;
  try {
    e2 = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
  } catch (e3) {
    return;
  }
  const i2 = e2 && (function(e3) {
    try {
      return Q.decodeString(e3, true);
    } catch (e4) {
      console.error("base64Decode failed: ", e4);
    }
    return null;
  })(e2[1]);
  return i2 ? (function sanitizeCookieDefaults(e3) {
    var _a;
    if (!e3 || "object" != typeof e3 || Array.isArray(e3)) return;
    const i3 = e3;
    if ("forceEnvironment" in i3 && (warnAboutCookieOnce("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."), delete i3.forceEnvironment), "emulatorHosts" in i3) {
      const e4 = "undefined" != typeof location && location ? location.hostname : (_a = document.location) == null ? void 0 : _a.hostname;
      if (e4 && L.test(e4)) if (!i3.emulatorHosts || "object" != typeof i3.emulatorHosts || Array.isArray(i3.emulatorHosts)) delete i3.emulatorHosts;
      else {
        for (const e5 of Object.keys(i3.emulatorHosts)) {
          const s2 = i3.emulatorHosts[e5];
          isLoopbackHostWithPort(s2) || (warnAboutCookieOnce(`Ignoring \`emulatorHosts.${e5}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s2)}' is not a loopback host, so '${e5}' will connect to production. Call connect*Emulator() to use an emulator on another host.`), delete i3.emulatorHosts[e5]);
        }
        0 === Object.keys(i3.emulatorHosts).length && delete i3.emulatorHosts;
      }
      else warnAboutCookieOnce(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${e4 || "unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`), delete i3.emulatorHosts;
    }
    return Object.keys(i3).length > 0 ? i3 : void 0;
  })(JSON.parse(i2)) : void 0;
}, getDefaults = () => {
  try {
    return getDefaultsFromGlobal() || (() => {
      if ("undefined" == typeof process || void 0 === process.env) return;
      const e2 = process.env.__FIREBASE_DEFAULTS__;
      return e2 ? JSON.parse(e2) : void 0;
    })() || getDefaultsFromCookie();
  } catch (e2) {
    return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e2}`);
  }
}, getDefaultEmulatorHostnameAndPort = (e2) => {
  const i2 = ((e3) => {
    var _a, _b;
    return (_b = (_a = getDefaults()) == null ? void 0 : _a.emulatorHosts) == null ? void 0 : _b[e3];
  })(e2);
  if (!i2) return;
  const s2 = i2.lastIndexOf(":");
  if (s2 <= 0 || s2 + 1 === i2.length) throw new Error(`Invalid host ${i2} with no separate hostname and port!`);
  const V2 = parseInt(i2.substring(s2 + 1), 10);
  return "[" === i2[0] ? [i2.substring(1, s2 - 1), V2] : [i2.substring(0, s2), V2];
};
class FirebaseError extends Error {
  constructor(e2, i2, s2) {
    super(i2), this.code = e2, this.customData = s2, this.name = "FirebaseError", Object.setPrototypeOf(this, FirebaseError.prototype), Error.captureStackTrace && Error.captureStackTrace(this, ErrorFactory.prototype.create);
  }
}
class ErrorFactory {
  constructor(e2, i2, s2) {
    this.service = e2, this.serviceName = i2, this.errors = s2;
  }
  create(e2, ...i2) {
    const s2 = i2[0] || {}, V2 = `${this.service}/${e2}`, R2 = this.errors[e2], M2 = R2 ? (function replaceTemplate(e3, i3) {
      try {
        let s3 = 0, V3 = "";
        for (; s3 < e3.length; ) {
          const R3 = e3.indexOf("{$", s3);
          if (-1 === R3) {
            V3 += e3.substring(s3);
            break;
          }
          const M3 = e3.indexOf("}", R3 + 2);
          if (-1 === M3) {
            V3 += e3.substring(s3);
            break;
          }
          const Q3 = e3.substring(R3 + 2, M3), L2 = i3[Q3];
          V3 += e3.substring(s3, R3) + (null != L2 ? String(L2) : `<${Q3}?>`), s3 = M3 + 1;
        }
        return V3;
      } catch (i4) {
        return e3;
      }
    })(R2, s2) : "Error", Q2 = `${this.serviceName}: ${M2} (${V2}).`;
    return new FirebaseError(V2, Q2, s2);
  }
}
function deepEqual(e2, i2) {
  if (e2 === i2) return true;
  const s2 = Object.keys(e2), V2 = Object.keys(i2);
  for (const R2 of s2) {
    if (!V2.includes(R2)) return false;
    const s3 = e2[R2], M2 = i2[R2];
    if (isObject(s3) && isObject(M2)) {
      if (!deepEqual(s3, M2)) return false;
    } else if (s3 !== M2) return false;
  }
  for (const e3 of V2) if (!s2.includes(e3)) return false;
  return true;
}
function isObject(e2) {
  return null !== e2 && "object" == typeof e2;
}
function getModularInstance(e2) {
  return e2 && e2._delegate ? e2._delegate : e2;
}
function isCloudWorkstation(e2) {
  try {
    return (e2.startsWith("http://") || e2.startsWith("https://") ? new URL(e2).hostname : e2).endsWith(".cloudworkstations.dev");
  } catch {
    return false;
  }
}
class Component {
  constructor(e2, i2, s2) {
    this.name = e2, this.instanceFactory = i2, this.type = s2, this.multipleInstances = false, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null;
  }
  setInstantiationMode(e2) {
    return this.instantiationMode = e2, this;
  }
  setMultipleInstances(e2) {
    return this.multipleInstances = e2, this;
  }
  setServiceProps(e2) {
    return this.serviceProps = e2, this;
  }
  setInstanceCreatedCallback(e2) {
    return this.onInstanceCreated = e2, this;
  }
}
var X, Z, ee;
!(function(e2) {
  e2.LAZY = "LAZY", e2.EAGER = "EAGER", e2.EXPLICIT = "EXPLICIT";
})(X || (X = {})), (function(e2) {
  e2.PUBLIC = "PUBLIC", e2.PRIVATE = "PRIVATE", e2.VERSION = "VERSION";
})(Z || (Z = {})), (function(e2) {
  e2[e2.DEBUG = 0] = "DEBUG", e2[e2.VERBOSE = 1] = "VERBOSE", e2[e2.INFO = 2] = "INFO", e2[e2.WARN = 3] = "WARN", e2[e2.ERROR = 4] = "ERROR", e2[e2.SILENT = 5] = "SILENT";
})(ee || (ee = {}));
const te = { debug: ee.DEBUG, verbose: ee.VERBOSE, info: ee.INFO, warn: ee.WARN, error: ee.ERROR, silent: ee.SILENT }, re = ee.INFO, le = { [ee.DEBUG]: "log", [ee.VERBOSE]: "log", [ee.INFO]: "info", [ee.WARN]: "warn", [ee.ERROR]: "error" }, defaultLogHandler = (e2, i2, ...s2) => {
  if (i2 < e2.logLevel) return;
  const V2 = (/* @__PURE__ */ new Date()).toISOString(), R2 = le[i2];
  if (!R2) throw new Error(`Attempted to log a message with an invalid logType (value: ${i2})`);
  console[R2](`[${V2}]  ${e2.name}:`, ...s2);
};
var ce, he = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
function __classPrivateFieldGet(e2, i2, s2, V2) {
  if ("a" === s2 && !V2) throw new TypeError("Private accessor was defined without a getter");
  if ("function" == typeof i2 ? e2 !== i2 || !V2 : !i2.has(e2)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return "m" === s2 ? V2 : "a" === s2 ? V2.call(e2) : V2 ? V2.value : i2.get(e2);
}
(function() {
  var e2;
  function m() {
    this.blockSize = -1, this.blockSize = 64, this.g = Array(4), this.C = Array(this.blockSize), this.o = this.h = 0, this.u();
  }
  function n2(e3, i3, s3) {
    s3 || (s3 = 0);
    const V3 = Array(16);
    if ("string" == typeof i3) for (var R3 = 0; R3 < 16; ++R3) V3[R3] = i3.charCodeAt(s3++) | i3.charCodeAt(s3++) << 8 | i3.charCodeAt(s3++) << 16 | i3.charCodeAt(s3++) << 24;
    else for (R3 = 0; R3 < 16; ++R3) V3[R3] = i3[s3++] | i3[s3++] << 8 | i3[s3++] << 16 | i3[s3++] << 24;
    i3 = e3.g[0], s3 = e3.g[1], R3 = e3.g[2];
    let M2, Q2 = e3.g[3];
    M2 = i3 + (Q2 ^ s3 & (R3 ^ Q2)) + V3[0] + 3614090360 & 4294967295, M2 = Q2 + (R3 ^ (i3 = s3 + (M2 << 7 & 4294967295 | M2 >>> 25)) & (s3 ^ R3)) + V3[1] + 3905402710 & 4294967295, Q2 = i3 + (M2 << 12 & 4294967295 | M2 >>> 20), M2 = R3 + (s3 ^ Q2 & (i3 ^ s3)) + V3[2] + 606105819 & 4294967295, M2 = s3 + (i3 ^ (R3 = Q2 + (M2 << 17 & 4294967295 | M2 >>> 15)) & (Q2 ^ i3)) + V3[3] + 3250441966 & 4294967295, M2 = i3 + (Q2 ^ (s3 = R3 + (M2 << 22 & 4294967295 | M2 >>> 10)) & (R3 ^ Q2)) + V3[4] + 4118548399 & 4294967295, M2 = Q2 + (R3 ^ (i3 = s3 + (M2 << 7 & 4294967295 | M2 >>> 25)) & (s3 ^ R3)) + V3[5] + 1200080426 & 4294967295, Q2 = i3 + (M2 << 12 & 4294967295 | M2 >>> 20), M2 = R3 + (s3 ^ Q2 & (i3 ^ s3)) + V3[6] + 2821735955 & 4294967295, M2 = s3 + (i3 ^ (R3 = Q2 + (M2 << 17 & 4294967295 | M2 >>> 15)) & (Q2 ^ i3)) + V3[7] + 4249261313 & 4294967295, M2 = i3 + (Q2 ^ (s3 = R3 + (M2 << 22 & 4294967295 | M2 >>> 10)) & (R3 ^ Q2)) + V3[8] + 1770035416 & 4294967295, M2 = Q2 + (R3 ^ (i3 = s3 + (M2 << 7 & 4294967295 | M2 >>> 25)) & (s3 ^ R3)) + V3[9] + 2336552879 & 4294967295, Q2 = i3 + (M2 << 12 & 4294967295 | M2 >>> 20), M2 = R3 + (s3 ^ Q2 & (i3 ^ s3)) + V3[10] + 4294925233 & 4294967295, M2 = s3 + (i3 ^ (R3 = Q2 + (M2 << 17 & 4294967295 | M2 >>> 15)) & (Q2 ^ i3)) + V3[11] + 2304563134 & 4294967295, M2 = i3 + (Q2 ^ (s3 = R3 + (M2 << 22 & 4294967295 | M2 >>> 10)) & (R3 ^ Q2)) + V3[12] + 1804603682 & 4294967295, M2 = Q2 + (R3 ^ (i3 = s3 + (M2 << 7 & 4294967295 | M2 >>> 25)) & (s3 ^ R3)) + V3[13] + 4254626195 & 4294967295, Q2 = i3 + (M2 << 12 & 4294967295 | M2 >>> 20), M2 = R3 + (s3 ^ Q2 & (i3 ^ s3)) + V3[14] + 2792965006 & 4294967295, M2 = s3 + (i3 ^ (R3 = Q2 + (M2 << 17 & 4294967295 | M2 >>> 15)) & (Q2 ^ i3)) + V3[15] + 1236535329 & 4294967295, M2 = i3 + (R3 ^ Q2 & ((s3 = R3 + (M2 << 22 & 4294967295 | M2 >>> 10)) ^ R3)) + V3[1] + 4129170786 & 4294967295, M2 = Q2 + (s3 ^ R3 & ((i3 = s3 + (M2 << 5 & 4294967295 | M2 >>> 27)) ^ s3)) + V3[6] + 3225465664 & 4294967295, Q2 = i3 + (M2 << 9 & 4294967295 | M2 >>> 23), M2 = R3 + (i3 ^ s3 & (Q2 ^ i3)) + V3[11] + 643717713 & 4294967295, M2 = s3 + (Q2 ^ i3 & ((R3 = Q2 + (M2 << 14 & 4294967295 | M2 >>> 18)) ^ Q2)) + V3[0] + 3921069994 & 4294967295, M2 = i3 + (R3 ^ Q2 & ((s3 = R3 + (M2 << 20 & 4294967295 | M2 >>> 12)) ^ R3)) + V3[5] + 3593408605 & 4294967295, M2 = Q2 + (s3 ^ R3 & ((i3 = s3 + (M2 << 5 & 4294967295 | M2 >>> 27)) ^ s3)) + V3[10] + 38016083 & 4294967295, Q2 = i3 + (M2 << 9 & 4294967295 | M2 >>> 23), M2 = R3 + (i3 ^ s3 & (Q2 ^ i3)) + V3[15] + 3634488961 & 4294967295, M2 = s3 + (Q2 ^ i3 & ((R3 = Q2 + (M2 << 14 & 4294967295 | M2 >>> 18)) ^ Q2)) + V3[4] + 3889429448 & 4294967295, M2 = i3 + (R3 ^ Q2 & ((s3 = R3 + (M2 << 20 & 4294967295 | M2 >>> 12)) ^ R3)) + V3[9] + 568446438 & 4294967295, M2 = Q2 + (s3 ^ R3 & ((i3 = s3 + (M2 << 5 & 4294967295 | M2 >>> 27)) ^ s3)) + V3[14] + 3275163606 & 4294967295, Q2 = i3 + (M2 << 9 & 4294967295 | M2 >>> 23), M2 = R3 + (i3 ^ s3 & (Q2 ^ i3)) + V3[3] + 4107603335 & 4294967295, M2 = s3 + (Q2 ^ i3 & ((R3 = Q2 + (M2 << 14 & 4294967295 | M2 >>> 18)) ^ Q2)) + V3[8] + 1163531501 & 4294967295, M2 = i3 + (R3 ^ Q2 & ((s3 = R3 + (M2 << 20 & 4294967295 | M2 >>> 12)) ^ R3)) + V3[13] + 2850285829 & 4294967295, M2 = Q2 + (s3 ^ R3 & ((i3 = s3 + (M2 << 5 & 4294967295 | M2 >>> 27)) ^ s3)) + V3[2] + 4243563512 & 4294967295, Q2 = i3 + (M2 << 9 & 4294967295 | M2 >>> 23), M2 = R3 + (i3 ^ s3 & (Q2 ^ i3)) + V3[7] + 1735328473 & 4294967295, M2 = s3 + (Q2 ^ i3 & ((R3 = Q2 + (M2 << 14 & 4294967295 | M2 >>> 18)) ^ Q2)) + V3[12] + 2368359562 & 4294967295, M2 = i3 + ((s3 = R3 + (M2 << 20 & 4294967295 | M2 >>> 12)) ^ R3 ^ Q2) + V3[5] + 4294588738 & 4294967295, M2 = Q2 + ((i3 = s3 + (M2 << 4 & 4294967295 | M2 >>> 28)) ^ s3 ^ R3) + V3[8] + 2272392833 & 4294967295, Q2 = i3 + (M2 << 11 & 4294967295 | M2 >>> 21), M2 = R3 + (Q2 ^ i3 ^ s3) + V3[11] + 1839030562 & 4294967295, M2 = s3 + ((R3 = Q2 + (M2 << 16 & 4294967295 | M2 >>> 16)) ^ Q2 ^ i3) + V3[14] + 4259657740 & 4294967295, M2 = i3 + ((s3 = R3 + (M2 << 23 & 4294967295 | M2 >>> 9)) ^ R3 ^ Q2) + V3[1] + 2763975236 & 4294967295, M2 = Q2 + ((i3 = s3 + (M2 << 4 & 4294967295 | M2 >>> 28)) ^ s3 ^ R3) + V3[4] + 1272893353 & 4294967295, Q2 = i3 + (M2 << 11 & 4294967295 | M2 >>> 21), M2 = R3 + (Q2 ^ i3 ^ s3) + V3[7] + 4139469664 & 4294967295, M2 = s3 + ((R3 = Q2 + (M2 << 16 & 4294967295 | M2 >>> 16)) ^ Q2 ^ i3) + V3[10] + 3200236656 & 4294967295, M2 = i3 + ((s3 = R3 + (M2 << 23 & 4294967295 | M2 >>> 9)) ^ R3 ^ Q2) + V3[13] + 681279174 & 4294967295, M2 = Q2 + ((i3 = s3 + (M2 << 4 & 4294967295 | M2 >>> 28)) ^ s3 ^ R3) + V3[0] + 3936430074 & 4294967295, Q2 = i3 + (M2 << 11 & 4294967295 | M2 >>> 21), M2 = R3 + (Q2 ^ i3 ^ s3) + V3[3] + 3572445317 & 4294967295, M2 = s3 + ((R3 = Q2 + (M2 << 16 & 4294967295 | M2 >>> 16)) ^ Q2 ^ i3) + V3[6] + 76029189 & 4294967295, M2 = i3 + ((s3 = R3 + (M2 << 23 & 4294967295 | M2 >>> 9)) ^ R3 ^ Q2) + V3[9] + 3654602809 & 4294967295, M2 = Q2 + ((i3 = s3 + (M2 << 4 & 4294967295 | M2 >>> 28)) ^ s3 ^ R3) + V3[12] + 3873151461 & 4294967295, Q2 = i3 + (M2 << 11 & 4294967295 | M2 >>> 21), M2 = R3 + (Q2 ^ i3 ^ s3) + V3[15] + 530742520 & 4294967295, M2 = s3 + ((R3 = Q2 + (M2 << 16 & 4294967295 | M2 >>> 16)) ^ Q2 ^ i3) + V3[2] + 3299628645 & 4294967295, M2 = i3 + (R3 ^ ((s3 = R3 + (M2 << 23 & 4294967295 | M2 >>> 9)) | ~Q2)) + V3[0] + 4096336452 & 4294967295, M2 = Q2 + (s3 ^ ((i3 = s3 + (M2 << 6 & 4294967295 | M2 >>> 26)) | ~R3)) + V3[7] + 1126891415 & 4294967295, Q2 = i3 + (M2 << 10 & 4294967295 | M2 >>> 22), M2 = R3 + (i3 ^ (Q2 | ~s3)) + V3[14] + 2878612391 & 4294967295, M2 = s3 + (Q2 ^ ((R3 = Q2 + (M2 << 15 & 4294967295 | M2 >>> 17)) | ~i3)) + V3[5] + 4237533241 & 4294967295, M2 = i3 + (R3 ^ ((s3 = R3 + (M2 << 21 & 4294967295 | M2 >>> 11)) | ~Q2)) + V3[12] + 1700485571 & 4294967295, M2 = Q2 + (s3 ^ ((i3 = s3 + (M2 << 6 & 4294967295 | M2 >>> 26)) | ~R3)) + V3[3] + 2399980690 & 4294967295, Q2 = i3 + (M2 << 10 & 4294967295 | M2 >>> 22), M2 = R3 + (i3 ^ (Q2 | ~s3)) + V3[10] + 4293915773 & 4294967295, M2 = s3 + (Q2 ^ ((R3 = Q2 + (M2 << 15 & 4294967295 | M2 >>> 17)) | ~i3)) + V3[1] + 2240044497 & 4294967295, M2 = i3 + (R3 ^ ((s3 = R3 + (M2 << 21 & 4294967295 | M2 >>> 11)) | ~Q2)) + V3[8] + 1873313359 & 4294967295, M2 = Q2 + (s3 ^ ((i3 = s3 + (M2 << 6 & 4294967295 | M2 >>> 26)) | ~R3)) + V3[15] + 4264355552 & 4294967295, Q2 = i3 + (M2 << 10 & 4294967295 | M2 >>> 22), M2 = R3 + (i3 ^ (Q2 | ~s3)) + V3[6] + 2734768916 & 4294967295, M2 = s3 + (Q2 ^ ((R3 = Q2 + (M2 << 15 & 4294967295 | M2 >>> 17)) | ~i3)) + V3[13] + 1309151649 & 4294967295, M2 = i3 + (R3 ^ ((s3 = R3 + (M2 << 21 & 4294967295 | M2 >>> 11)) | ~Q2)) + V3[4] + 4149444226 & 4294967295, M2 = Q2 + (s3 ^ ((i3 = s3 + (M2 << 6 & 4294967295 | M2 >>> 26)) | ~R3)) + V3[11] + 3174756917 & 4294967295, Q2 = i3 + (M2 << 10 & 4294967295 | M2 >>> 22), M2 = R3 + (i3 ^ (Q2 | ~s3)) + V3[2] + 718787259 & 4294967295, M2 = s3 + (Q2 ^ ((R3 = Q2 + (M2 << 15 & 4294967295 | M2 >>> 17)) | ~i3)) + V3[9] + 3951481745 & 4294967295, e3.g[0] = e3.g[0] + i3 & 4294967295, e3.g[1] = e3.g[1] + (R3 + (M2 << 21 & 4294967295 | M2 >>> 11)) & 4294967295, e3.g[2] = e3.g[2] + R3 & 4294967295, e3.g[3] = e3.g[3] + Q2 & 4294967295;
  }
  function t(e3, i3) {
    this.h = i3;
    const s3 = [];
    let V3 = true;
    for (let R3 = e3.length - 1; R3 >= 0; R3--) {
      const M2 = 0 | e3[R3];
      V3 && M2 == i3 || (s3[R3] = M2, V3 = false);
    }
    this.g = s3;
  }
  !(function k2(e3, i3) {
    function c() {
    }
    c.prototype = i3.prototype, e3.F = i3.prototype, e3.prototype = new c(), e3.prototype.constructor = e3, e3.D = function(e4, s3, V3) {
      for (var R3 = Array(arguments.length - 2), M2 = 2; M2 < arguments.length; M2++) R3[M2 - 2] = arguments[M2];
      return i3.prototype[s3].apply(e4, R3);
    };
  })(m, function l2() {
    this.blockSize = -1;
  }), m.prototype.u = function() {
    this.g[0] = 1732584193, this.g[1] = 4023233417, this.g[2] = 2562383102, this.g[3] = 271733878, this.o = this.h = 0;
  }, m.prototype.v = function(e3, i3) {
    void 0 === i3 && (i3 = e3.length);
    const s3 = i3 - this.blockSize, V3 = this.C;
    let R3 = this.h, M2 = 0;
    for (; M2 < i3; ) {
      if (0 == R3) for (; M2 <= s3; ) n2(this, e3, M2), M2 += this.blockSize;
      if ("string" == typeof e3) {
        for (; M2 < i3; ) if (V3[R3++] = e3.charCodeAt(M2++), R3 == this.blockSize) {
          n2(this, V3), R3 = 0;
          break;
        }
      } else for (; M2 < i3; ) if (V3[R3++] = e3[M2++], R3 == this.blockSize) {
        n2(this, V3), R3 = 0;
        break;
      }
    }
    this.h = R3, this.o += i3;
  }, m.prototype.A = function() {
    var e3 = Array((this.h < 56 ? this.blockSize : 2 * this.blockSize) - this.h);
    e3[0] = 128;
    for (var i3 = 1; i3 < e3.length - 8; ++i3) e3[i3] = 0;
    i3 = 8 * this.o;
    for (var s3 = e3.length - 8; s3 < e3.length; ++s3) e3[s3] = 255 & i3, i3 /= 256;
    for (this.v(e3), e3 = Array(16), i3 = 0, s3 = 0; s3 < 4; ++s3) for (let V3 = 0; V3 < 32; V3 += 8) e3[i3++] = this.g[s3] >>> V3 & 255;
    return e3;
  };
  var i2 = {};
  function u2(e3) {
    return -128 <= e3 && e3 < 128 ? (function p2(e4, s3) {
      var V3 = i2;
      return Object.prototype.hasOwnProperty.call(V3, e4) ? V3[e4] : V3[e4] = s3(e4);
    })(e3, function(e4) {
      return new t([0 | e4], e4 < 0 ? -1 : 0);
    }) : new t([0 | e3], e3 < 0 ? -1 : 0);
  }
  function v2(e3) {
    if (isNaN(e3) || !isFinite(e3)) return s2;
    if (e3 < 0) return x(v2(-e3));
    const i3 = [];
    let V3 = 1;
    for (let s3 = 0; e3 >= V3; s3++) i3[s3] = e3 / V3 | 0, V3 *= 4294967296;
    return new t(i3, 0);
  }
  var s2 = u2(0), V2 = u2(1), R2 = u2(16777216);
  function C2(e3) {
    if (0 != e3.h) return false;
    for (let i3 = 0; i3 < e3.g.length; i3++) if (0 != e3.g[i3]) return false;
    return true;
  }
  function B2(e3) {
    return -1 == e3.h;
  }
  function x(e3) {
    const i3 = e3.g.length, s3 = [];
    for (let V3 = 0; V3 < i3; V3++) s3[V3] = ~e3.g[V3];
    return new t(s3, ~e3.h).add(V2);
  }
  function F2(e3, i3) {
    return e3.add(x(i3));
  }
  function G(e3, i3) {
    for (; (65535 & e3[i3]) != e3[i3]; ) e3[i3 + 1] += e3[i3] >>> 16, e3[i3] &= 65535, i3++;
  }
  function H(e3, i3) {
    this.g = e3, this.h = i3;
  }
  function D2(e3, i3) {
    if (C2(i3)) throw Error("division by zero");
    if (C2(e3)) return new H(s2, s2);
    if (B2(e3)) return i3 = D2(x(e3), i3), new H(x(i3.g), x(i3.h));
    if (B2(i3)) return i3 = D2(e3, x(i3)), new H(x(i3.g), i3.h);
    if (e3.g.length > 30) {
      if (B2(e3) || B2(i3)) throw Error("slowDivide_ only works with positive integers.");
      for (var R3 = V2, M2 = i3; M2.l(e3) <= 0; ) R3 = I(R3), M2 = I(M2);
      var Q2 = J(R3, 1), L2 = J(M2, 1);
      for (M2 = J(M2, 2), R3 = J(R3, 2); !C2(M2); ) {
        var U2 = L2.add(M2);
        U2.l(e3) <= 0 && (Q2 = Q2.add(R3), L2 = U2), M2 = J(M2, 1), R3 = J(R3, 1);
      }
      return i3 = F2(e3, Q2.j(i3)), new H(Q2, i3);
    }
    for (Q2 = s2; e3.l(i3) >= 0; ) {
      for (R3 = Math.max(1, Math.floor(e3.m() / i3.m())), M2 = (M2 = Math.ceil(Math.log(R3) / Math.LN2)) <= 48 ? 1 : Math.pow(2, M2 - 48), U2 = (L2 = v2(R3)).j(i3); B2(U2) || U2.l(e3) > 0; ) U2 = (L2 = v2(R3 -= M2)).j(i3);
      C2(L2) && (L2 = V2), Q2 = Q2.add(L2), e3 = F2(e3, U2);
    }
    return new H(Q2, e3);
  }
  function I(e3) {
    const i3 = e3.g.length + 1, s3 = [];
    for (let V3 = 0; V3 < i3; V3++) s3[V3] = e3.i(V3) << 1 | e3.i(V3 - 1) >>> 31;
    return new t(s3, e3.h);
  }
  function J(e3, i3) {
    const s3 = i3 >> 5;
    i3 %= 32;
    const V3 = e3.g.length - s3, R3 = [];
    for (let M2 = 0; M2 < V3; M2++) R3[M2] = i3 > 0 ? e3.i(M2 + s3) >>> i3 | e3.i(M2 + s3 + 1) << 32 - i3 : e3.i(M2 + s3);
    return new t(R3, e3.h);
  }
  (e2 = t.prototype).m = function() {
    if (B2(this)) return -x(this).m();
    let e3 = 0, i3 = 1;
    for (let s3 = 0; s3 < this.g.length; s3++) {
      const V3 = this.i(s3);
      e3 += (V3 >= 0 ? V3 : 4294967296 + V3) * i3, i3 *= 4294967296;
    }
    return e3;
  }, e2.toString = function(e3) {
    if ((e3 = e3 || 10) < 2 || 36 < e3) throw Error("radix out of range: " + e3);
    if (C2(this)) return "0";
    if (B2(this)) return "-" + x(this).toString(e3);
    const i3 = v2(Math.pow(e3, 6));
    var s3 = this;
    let V3 = "";
    for (; ; ) {
      const R3 = D2(s3, i3).g;
      let M2 = (((s3 = F2(s3, R3.j(i3))).g.length > 0 ? s3.g[0] : s3.h) >>> 0).toString(e3);
      if (C2(s3 = R3)) return M2 + V3;
      for (; M2.length < 6; ) M2 = "0" + M2;
      V3 = M2 + V3;
    }
  }, e2.i = function(e3) {
    return e3 < 0 ? 0 : e3 < this.g.length ? this.g[e3] : this.h;
  }, e2.l = function(e3) {
    return B2(e3 = F2(this, e3)) ? -1 : C2(e3) ? 0 : 1;
  }, e2.abs = function() {
    return B2(this) ? x(this) : this;
  }, e2.add = function(e3) {
    const i3 = Math.max(this.g.length, e3.g.length), s3 = [];
    let V3 = 0;
    for (let R3 = 0; R3 <= i3; R3++) {
      let i4 = V3 + (65535 & this.i(R3)) + (65535 & e3.i(R3)), M2 = (i4 >>> 16) + (this.i(R3) >>> 16) + (e3.i(R3) >>> 16);
      V3 = M2 >>> 16, i4 &= 65535, M2 &= 65535, s3[R3] = M2 << 16 | i4;
    }
    return new t(s3, -2147483648 & s3[s3.length - 1] ? -1 : 0);
  }, e2.j = function(e3) {
    if (C2(this) || C2(e3)) return s2;
    if (B2(this)) return B2(e3) ? x(this).j(x(e3)) : x(x(this).j(e3));
    if (B2(e3)) return x(this.j(x(e3)));
    if (this.l(R2) < 0 && e3.l(R2) < 0) return v2(this.m() * e3.m());
    const i3 = this.g.length + e3.g.length, V3 = [];
    for (var M2 = 0; M2 < 2 * i3; M2++) V3[M2] = 0;
    for (M2 = 0; M2 < this.g.length; M2++) for (let i4 = 0; i4 < e3.g.length; i4++) {
      const s3 = this.i(M2) >>> 16, R3 = 65535 & this.i(M2), Q2 = e3.i(i4) >>> 16, L2 = 65535 & e3.i(i4);
      V3[2 * M2 + 2 * i4] += R3 * L2, G(V3, 2 * M2 + 2 * i4), V3[2 * M2 + 2 * i4 + 1] += s3 * L2, G(V3, 2 * M2 + 2 * i4 + 1), V3[2 * M2 + 2 * i4 + 1] += R3 * Q2, G(V3, 2 * M2 + 2 * i4 + 1), V3[2 * M2 + 2 * i4 + 2] += s3 * Q2, G(V3, 2 * M2 + 2 * i4 + 2);
    }
    for (e3 = 0; e3 < i3; e3++) V3[e3] = V3[2 * e3 + 1] << 16 | V3[2 * e3];
    for (e3 = i3; e3 < 2 * i3; e3++) V3[e3] = 0;
    return new t(V3, 0);
  }, e2.B = function(e3) {
    return D2(this, e3).h;
  }, e2.and = function(e3) {
    const i3 = Math.max(this.g.length, e3.g.length), s3 = [];
    for (let V3 = 0; V3 < i3; V3++) s3[V3] = this.i(V3) & e3.i(V3);
    return new t(s3, this.h & e3.h);
  }, e2.or = function(e3) {
    const i3 = Math.max(this.g.length, e3.g.length), s3 = [];
    for (let V3 = 0; V3 < i3; V3++) s3[V3] = this.i(V3) | e3.i(V3);
    return new t(s3, this.h | e3.h);
  }, e2.xor = function(e3) {
    const i3 = Math.max(this.g.length, e3.g.length), s3 = [];
    for (let V3 = 0; V3 < i3; V3++) s3[V3] = this.i(V3) ^ e3.i(V3);
    return new t(s3, this.h ^ e3.h);
  }, m.prototype.digest = m.prototype.A, m.prototype.reset = m.prototype.u, m.prototype.update = m.prototype.v, t.prototype.add = t.prototype.add, t.prototype.multiply = t.prototype.j, t.prototype.modulo = t.prototype.B, t.prototype.compare = t.prototype.l, t.prototype.toNumber = t.prototype.m, t.prototype.toString = t.prototype.toString, t.prototype.getBits = t.prototype.i, t.fromNumber = v2, t.fromString = function y2(e3, i3) {
    if (0 == e3.length) throw Error("number format error: empty string");
    if ((i3 = i3 || 10) < 2 || 36 < i3) throw Error("radix out of range: " + i3);
    if ("-" == e3.charAt(0)) return x(y2(e3.substring(1), i3));
    if (e3.indexOf("-") >= 0) throw Error('number format error: interior "-" character');
    const V3 = v2(Math.pow(i3, 8));
    let R3 = s2;
    for (let s3 = 0; s3 < e3.length; s3 += 8) {
      var M2 = Math.min(8, e3.length - s3);
      const Q2 = parseInt(e3.substring(s3, s3 + M2), i3);
      M2 < 8 ? (M2 = v2(Math.pow(i3, M2)), R3 = R3.j(M2).add(v2(Q2))) : (R3 = R3.j(V3), R3 = R3.add(v2(Q2)));
    }
    return R3;
  }, ce = t;
}).apply(void 0 !== he ? he : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}), "function" == typeof SuppressedError && SuppressedError;
class User {
  constructor(e2) {
    this.uid = e2;
  }
  isAuthenticated() {
    return null != this.uid;
  }
  toKey() {
    return this.isAuthenticated() ? "uid:" + this.uid : "anonymous-user";
  }
  isEqual(e2) {
    return e2.uid === this.uid;
  }
}
User.UNAUTHENTICATED = new User(null), User.GOOGLE_CREDENTIALS = new User("google-credentials-uid"), User.FIRST_PARTY = new User("first-party-uid"), User.MOCK_USER = new User("mock-user");
let de = "13.5.1";
const fe = new class Logger {
  constructor(e2) {
    this.name = e2, this._logLevel = re, this._logHandler = defaultLogHandler, this._userLogHandler = null;
  }
  get logLevel() {
    return this._logLevel;
  }
  set logLevel(e2) {
    if (!(e2 in ee)) throw new TypeError(`Invalid value "${e2}" assigned to \`logLevel\``);
    this._logLevel = e2;
  }
  setLogLevel(e2) {
    this._logLevel = "string" == typeof e2 ? te[e2] : e2;
  }
  get logHandler() {
    return this._logHandler;
  }
  set logHandler(e2) {
    if ("function" != typeof e2) throw new TypeError("Value assigned to `logHandler` must be a function");
    this._logHandler = e2;
  }
  get userLogHandler() {
    return this._userLogHandler;
  }
  set userLogHandler(e2) {
    this._userLogHandler = e2;
  }
  debug(...e2) {
    this._userLogHandler && this._userLogHandler(this, ee.DEBUG, ...e2), this._logHandler(this, ee.DEBUG, ...e2);
  }
  log(...e2) {
    this._userLogHandler && this._userLogHandler(this, ee.VERBOSE, ...e2), this._logHandler(this, ee.VERBOSE, ...e2);
  }
  info(...e2) {
    this._userLogHandler && this._userLogHandler(this, ee.INFO, ...e2), this._logHandler(this, ee.INFO, ...e2);
  }
  warn(...e2) {
    this._userLogHandler && this._userLogHandler(this, ee.WARN, ...e2), this._logHandler(this, ee.WARN, ...e2);
  }
  error(...e2) {
    this._userLogHandler && this._userLogHandler(this, ee.ERROR, ...e2), this._logHandler(this, ee.ERROR, ...e2);
  }
}("@firebase/firestore");
function setLogLevel(e2) {
  fe.setLogLevel(e2);
}
function a(e2, ...i2) {
  if (fe.logLevel <= ee.DEBUG) {
    const s2 = i2.map(__PRIVATE_argToString);
    fe.debug(`Firestore (${de}): ${e2}`, ...s2);
  }
}
function st(e2, ...i2) {
  if (fe.logLevel <= ee.ERROR) {
    const s2 = i2.map(__PRIVATE_argToString);
    fe.error(`Firestore (${de}): ${e2}`, ...s2);
  }
}
function __PRIVATE_logWarn(e2, ...i2) {
  if (fe.logLevel <= ee.WARN) {
    const s2 = i2.map(__PRIVATE_argToString);
    fe.warn(`Firestore (${de}): ${e2}`, ...s2);
  }
}
function __PRIVATE_argToString(e2) {
  if ("string" == typeof e2) return e2;
  try {
    return (function __PRIVATE_formatJSON(e3) {
      return JSON.stringify(e3);
    })(e2);
  } catch (i2) {
    return e2;
  }
}
function z(e2, i2, s2) {
  let V2 = "Unexpected state";
  "string" == typeof i2 ? V2 = i2 : s2 = i2, __PRIVATE__fail(e2, V2, s2);
}
function __PRIVATE__fail(e2, i2, s2) {
  let V2 = `FIRESTORE (${de}) INTERNAL ASSERTION FAILED: ${i2} (ID: ${e2.toString(16)})`;
  if (void 0 !== s2) try {
    V2 += " CONTEXT: " + JSON.stringify(s2);
  } catch (e3) {
    V2 += " CONTEXT: " + s2;
  }
  throw st(V2), new Error(V2);
}
function $(e2, i2, s2, V2) {
  let R2 = "Unexpected state";
  "string" == typeof s2 ? R2 = s2 : V2 = s2, e2 || __PRIVATE__fail(i2, R2, V2);
}
function __PRIVATE_debugCast(e2, i2) {
  return e2;
}
const me = "ok", pe = "cancelled", ge = "unknown", Te = "invalid-argument", ye = "deadline-exceeded", Ee = "not-found", Ve = "already-exists", Ie = "permission-denied", Ae = "unauthenticated", Pe = "resource-exhausted", Re = "failed-precondition", be = "aborted", we = "out-of-range", ve = "unimplemented", Se = "internal", xe = "unavailable", Ne = "data-loss";
class k extends FirebaseError {
  constructor(e2, i2) {
    super(e2, i2), this.code = e2, this.message = i2, this.toString = () => `${this.name}: [code=${this.code}]: ${this.message}`;
  }
}
class __PRIVATE_OAuthToken {
  constructor(e2, i2) {
    this.user = i2, this.type = "OAuth", this.headers = /* @__PURE__ */ new Map(), this.headers.set("Authorization", `Bearer ${e2}`);
  }
}
class __PRIVATE_EmptyAuthCredentialsProvider {
  getToken() {
    return Promise.resolve(null);
  }
  invalidateToken() {
  }
  start(e2, i2) {
    e2.enqueueRetryable(() => i2(User.UNAUTHENTICATED));
  }
  shutdown() {
  }
}
class __PRIVATE_EmulatorAuthCredentialsProvider {
  constructor(e2) {
    this.token = e2, this.changeListener = null;
  }
  getToken() {
    return Promise.resolve(this.token);
  }
  invalidateToken() {
  }
  start(e2, i2) {
    this.changeListener = i2, e2.enqueueRetryable(() => i2(this.token.user));
  }
  shutdown() {
    this.changeListener = null;
  }
}
class r {
  constructor(e2) {
    this.auth = null, e2.onInit((e3) => {
      this.auth = e3;
    });
  }
  getToken() {
    return this.auth ? this.auth.getToken().then((e2) => e2 ? ($("string" == typeof e2.accessToken, 42297, { fe: e2 }), new __PRIVATE_OAuthToken(e2.accessToken, new User(this.auth.getUid()))) : null) : Promise.resolve(null);
  }
  invalidateToken() {
  }
  start(e2, i2) {
  }
  shutdown() {
  }
}
class __PRIVATE_FirstPartyToken {
  constructor(e2, i2, s2) {
    this.he = e2, this.de = i2, this.me = s2, this.type = "FirstParty", this.user = User.FIRST_PARTY, this.Ee = /* @__PURE__ */ new Map();
  }
  Ve() {
    return this.me ? this.me() : null;
  }
  get headers() {
    this.Ee.set("X-Goog-AuthUser", this.he);
    const e2 = this.Ve();
    return e2 && this.Ee.set("Authorization", e2), this.de && this.Ee.set("X-Goog-Iam-Authorization-Token", this.de), this.Ee;
  }
}
class __PRIVATE_FirstPartyAuthCredentialsProvider {
  constructor(e2, i2, s2) {
    this.he = e2, this.de = i2, this.me = s2;
  }
  getToken() {
    return Promise.resolve(new __PRIVATE_FirstPartyToken(this.he, this.de, this.me));
  }
  start(e2, i2) {
    e2.enqueueRetryable(() => i2(User.FIRST_PARTY));
  }
  shutdown() {
  }
  invalidateToken() {
  }
}
class AppCheckToken {
  constructor(e2) {
    this.value = e2, this.type = "AppCheck", this.headers = /* @__PURE__ */ new Map(), e2 && e2.length > 0 && this.headers.set("x-firebase-appcheck", this.value);
  }
}
class o {
  constructor(i2, s2) {
    this.Te = s2, this.appCheck = null, this.Ie = null, e(i2) && i2.settings.appCheckToken && (this.Ie = i2.settings.appCheckToken), s2.onInit((e2) => {
      this.appCheck = e2;
    });
  }
  getToken() {
    return this.Ie ? Promise.resolve(new AppCheckToken(this.Ie)) : this.appCheck ? this.appCheck.getToken().then((e2) => e2 ? ($("string" == typeof e2.token, 3470, { tokenResult: e2 }), new AppCheckToken(e2.token)) : null) : Promise.resolve(null);
  }
  invalidateToken() {
  }
  start(e2, i2) {
  }
  shutdown() {
  }
}
class DatabaseInfo {
  constructor(e2, i2, s2, V2, R2, M2, Q2, L2, U2, K2, X2, Z2, ee2) {
    this.databaseId = e2, this.appId = i2, this.persistenceKey = s2, this.host = V2, this.ssl = R2, this.forceLongPolling = M2, this.autoDetectLongPolling = Q2, this.longPollingOptions = L2, this.useFetchStreams = U2, this.isUsingEmulator = K2, this.apiKey = X2, this._customHeaders = Z2, this.grpcFlowControlWindow = ee2;
  }
}
const Fe = "(default)";
class DatabaseId {
  constructor(e2, i2) {
    this.projectId = e2, this.database = i2 || Fe;
  }
  static empty() {
    return new DatabaseId("", "");
  }
  get isDefaultDatabase() {
    return this.database === Fe;
  }
  isEqual(e2) {
    return e2 instanceof DatabaseId && e2.projectId === this.projectId && e2.database === this.database;
  }
}
function __PRIVATE_randomBytes(e2) {
  const i2 = "undefined" != typeof self && (self.crypto || self.msCrypto), s2 = new Uint8Array(e2);
  if (i2 && "function" == typeof i2.getRandomValues) i2.getRandomValues(s2);
  else for (let i3 = 0; i3 < e2; i3++) s2[i3] = Math.floor(256 * Math.random());
  return s2;
}
class __PRIVATE_AutoId {
  static newId() {
    const e2 = 62 * Math.floor(256 / 62);
    let i2 = "";
    for (; i2.length < 20; ) {
      const s2 = __PRIVATE_randomBytes(40);
      for (let V2 = 0; V2 < s2.length; ++V2) i2.length < 20 && s2[V2] < e2 && (i2 += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(s2[V2] % 62));
    }
    return i2;
  }
}
function __PRIVATE_primitiveComparator(e2, i2) {
  return e2 < i2 ? -1 : e2 > i2 ? 1 : 0;
}
function __PRIVATE_compareUtf8Strings(e2, i2) {
  const s2 = Math.min(e2.length, i2.length);
  for (let V2 = 0; V2 < s2; V2++) {
    const s3 = e2.charAt(V2), R2 = i2.charAt(V2);
    if (s3 !== R2) return __PRIVATE_isSurrogate(s3) === __PRIVATE_isSurrogate(R2) ? __PRIVATE_primitiveComparator(s3, R2) : __PRIVATE_isSurrogate(s3) ? 1 : -1;
  }
  return __PRIVATE_primitiveComparator(e2.length, i2.length);
}
const ke = 55296, Ce = 57343;
function __PRIVATE_isSurrogate(e2) {
  const i2 = e2.charCodeAt(0);
  return i2 >= ke && i2 <= Ce;
}
function __PRIVATE_arrayEquals(e2, i2, s2) {
  return e2.length === i2.length && e2.every((e3, V2) => s2(e3, i2[V2]));
}
const De = "__name__";
class BasePath {
  constructor(e2, i2, s2) {
    void 0 === i2 ? i2 = 0 : i2 > e2.length && z(637, { offset: i2, range: e2.length }), void 0 === s2 ? s2 = e2.length - i2 : s2 > e2.length - i2 && z(1746, { length: s2, range: e2.length - i2 }), this.segments = e2, this.offset = i2, this.len = s2;
  }
  get length() {
    return this.len;
  }
  isEqual(e2) {
    return 0 === BasePath.comparator(this, e2);
  }
  child(e2) {
    const i2 = this.segments.slice(this.offset, this.limit());
    return e2 instanceof BasePath ? e2.forEach((e3) => {
      i2.push(e3);
    }) : i2.push(e2), this.construct(i2);
  }
  limit() {
    return this.offset + this.length;
  }
  popFirst(e2) {
    return e2 = void 0 === e2 ? 1 : e2, this.construct(this.segments, this.offset + e2, this.length - e2);
  }
  popLast() {
    return this.construct(this.segments, this.offset, this.length - 1);
  }
  firstSegment() {
    return this.segments[this.offset];
  }
  lastSegment() {
    return this.get(this.length - 1);
  }
  get(e2) {
    return this.segments[this.offset + e2];
  }
  isEmpty() {
    return 0 === this.length;
  }
  isPrefixOf(e2) {
    if (e2.length < this.length) return false;
    for (let i2 = 0; i2 < this.length; i2++) if (this.get(i2) !== e2.get(i2)) return false;
    return true;
  }
  isImmediateParentOf(e2) {
    if (this.length + 1 !== e2.length) return false;
    for (let i2 = 0; i2 < this.length; i2++) if (this.get(i2) !== e2.get(i2)) return false;
    return true;
  }
  forEach(e2) {
    for (let i2 = this.offset, s2 = this.limit(); i2 < s2; i2++) e2(this.segments[i2]);
  }
  toArray() {
    return this.segments.slice(this.offset, this.limit());
  }
  static comparator(e2, i2) {
    const s2 = Math.min(e2.length, i2.length);
    for (let V2 = 0; V2 < s2; V2++) {
      const s3 = BasePath.compareSegments(e2.get(V2), i2.get(V2));
      if (0 !== s3) return s3;
    }
    return __PRIVATE_primitiveComparator(e2.length, i2.length);
  }
  static compareSegments(e2, i2) {
    const s2 = BasePath.isNumericId(e2), V2 = BasePath.isNumericId(i2);
    return s2 && !V2 ? -1 : !s2 && V2 ? 1 : s2 && V2 ? BasePath.extractNumericId(e2).compare(BasePath.extractNumericId(i2)) : __PRIVATE_compareUtf8Strings(e2, i2);
  }
  static isNumericId(e2) {
    return e2.startsWith("__id") && e2.endsWith("__");
  }
  static extractNumericId(e2) {
    return ce.fromString(e2.substring(4, e2.length - 2));
  }
}
class ResourcePath extends BasePath {
  construct(e2, i2, s2) {
    return new ResourcePath(e2, i2, s2);
  }
  canonicalString() {
    return this.toArray().join("/");
  }
  toString() {
    return this.canonicalString();
  }
  toStringWithLeadingSlash() {
    return `/${this.canonicalString()}`;
  }
  toUriEncodedString() {
    return this.toArray().map(encodeURIComponent).join("/");
  }
  static fromString(...e2) {
    const i2 = [];
    for (const s2 of e2) {
      if (s2.indexOf("//") >= 0) throw new k(Te, `Invalid segment (${s2}). Paths must not contain // in them.`);
      i2.push(...s2.split("/").filter((e3) => e3.length > 0));
    }
    return new ResourcePath(i2);
  }
  static emptyPath() {
    return new ResourcePath([]);
  }
}
const Be = /^[_a-zA-Z][_a-zA-Z0-9]*$/;
let Oe = class FieldPath extends BasePath {
  construct(e2, i2, s2) {
    return new FieldPath(e2, i2, s2);
  }
  static isValidIdentifier(e2) {
    return Be.test(e2);
  }
  canonicalString() {
    return this.toArray().map((e2) => (e2 = e2.replace(/\\/g, "\\\\").replace(/`/g, "\\`"), FieldPath.isValidIdentifier(e2) || (e2 = "`" + e2 + "`"), e2)).join(".");
  }
  toString() {
    return this.canonicalString();
  }
  isKeyField() {
    return 1 === this.length && this.get(0) === De;
  }
  static keyField() {
    return new FieldPath([De]);
  }
  static fromServerFormat(e2) {
    const i2 = [];
    let s2 = "", V2 = 0;
    const __PRIVATE_addCurrentSegment = () => {
      if (0 === s2.length) throw new k(Te, `Invalid field path (${e2}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);
      i2.push(s2), s2 = "";
    };
    let R2 = false;
    for (; V2 < e2.length; ) {
      const i3 = e2[V2];
      if ("\\" === i3) {
        if (V2 + 1 === e2.length) throw new k(Te, "Path has trailing escape character: " + e2);
        const i4 = e2[V2 + 1];
        if ("\\" !== i4 && "." !== i4 && "`" !== i4) throw new k(Te, "Path has invalid escape sequence: " + e2);
        s2 += i4, V2 += 2;
      } else "`" === i3 ? (R2 = !R2, V2++) : "." !== i3 || R2 ? (s2 += i3, V2++) : (__PRIVATE_addCurrentSegment(), V2++);
    }
    if (__PRIVATE_addCurrentSegment(), R2) throw new k(Te, "Unterminated ` in path: " + e2);
    return new FieldPath(i2);
  }
  static emptyPath() {
    return new FieldPath([]);
  }
};
class S {
  constructor(e2) {
    this.path = e2;
  }
  static fromPath(e2) {
    return new S(ResourcePath.fromString(e2));
  }
  static fromName(e2) {
    return new S(ResourcePath.fromString(e2).popFirst(5));
  }
  static empty() {
    return new S(ResourcePath.emptyPath());
  }
  get collectionGroup() {
    return this.path.popLast().lastSegment();
  }
  hasCollectionId(e2) {
    return this.path.length >= 2 && this.path.get(this.path.length - 2) === e2;
  }
  getCollectionGroup() {
    return this.path.get(this.path.length - 2);
  }
  getCollectionPath() {
    return this.path.popLast();
  }
  isEqual(e2) {
    return null !== e2 && 0 === ResourcePath.comparator(this.path, e2.path);
  }
  toString() {
    return this.path.toString();
  }
  static comparator(e2, i2) {
    return ResourcePath.comparator(e2.path, i2.path);
  }
  static isDocumentKey(e2) {
    return e2.length % 2 == 0;
  }
  static fromSegments(e2) {
    return new S(new ResourcePath(e2.slice()));
  }
}
function Y(e2, i2, s2) {
  if (!s2) throw new k(Te, `Function ${e2}() cannot be called with an empty ${i2}.`);
}
function __PRIVATE_validateDocumentPath(e2) {
  if (!S.isDocumentKey(e2)) throw new k(Te, `Invalid document reference. Document references must have an even number of segments, but ${e2} has ${e2.length}.`);
}
function __PRIVATE_validateCollectionPath(e2) {
  if (S.isDocumentKey(e2)) throw new k(Te, `Invalid collection reference. Collection references must have an odd number of segments, but ${e2} has ${e2.length}.`);
}
function E(e2) {
  return "object" == typeof e2 && null !== e2 && (Object.getPrototypeOf(e2) === Object.prototype || null === Object.getPrototypeOf(e2));
}
function __PRIVATE_valueDescription(e2) {
  if (void 0 === e2) return "undefined";
  if (null === e2) return "null";
  if ("string" == typeof e2) return e2.length > 20 && (e2 = `${e2.substring(0, 20)}...`), JSON.stringify(e2);
  if ("number" == typeof e2 || "boolean" == typeof e2) return "" + e2;
  if ("object" == typeof e2) {
    if (e2 instanceof Array) return "an array";
    {
      const i2 = (function __PRIVATE_tryGetCustomObjectType(e3) {
        return e3.constructor ? e3.constructor.name : null;
      })(e2);
      return i2 ? `a custom ${i2} object` : "an object";
    }
  }
  return "function" == typeof e2 ? "a function" : z(12329, { type: typeof e2 });
}
function f(e2, i2) {
  if ("_delegate" in e2 && (e2 = e2._delegate), !(e2 instanceof i2)) {
    if (i2.name === e2.constructor.name) throw new k(Te, "Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");
    {
      const s2 = __PRIVATE_valueDescription(e2);
      throw new k(Te, `Expected type '${i2.name}', but it was: ${s2}`);
    }
  }
  return e2;
}
function __PRIVATE_validatePositiveNumber(e2, i2) {
  if (i2 <= 0) throw new k(Te, `Function ${e2}() requires a positive number, but it was: ${i2}.`);
}
function __PRIVATE_cloneLongPollingOptions(e2) {
  const i2 = {};
  return void 0 !== e2.timeoutSeconds && (i2.timeoutSeconds = e2.timeoutSeconds), i2;
}
let Me = null;
function tt(e2) {
  return null == e2;
}
function __PRIVATE_isNegativeZero(e2) {
  return 0 === e2 && 1 / e2 == -1 / 0;
}
const Qe = "RestConnection", Le = { BatchGetDocuments: "batchGet", Commit: "commit", RunQuery: "runQuery", RunAggregationQuery: "runAggregationQuery", ExecutePipeline: "executePipeline" };
class __PRIVATE_RestConnection {
  get Ae() {
    return false;
  }
  constructor(e2) {
    this.databaseInfo = e2, this.databaseId = e2.databaseId;
    const i2 = e2.ssl ? "https" : "http", s2 = encodeURIComponent(this.databaseId.projectId), V2 = encodeURIComponent(this.databaseId.database);
    this.Re = i2 + "://" + e2.host, this.Pe = `projects/${s2}/databases/${V2}`, this.ye = this.databaseId.database === Fe ? `project_id=${s2}` : `project_id=${s2}&database_id=${V2}`;
  }
  be(e2, i2, s2, V2, R2) {
    const M2 = (function __PRIVATE_generateUniqueDebugId() {
      return null === Me ? Me = (function __PRIVATE_generateInitialUniqueDebugId() {
        return 268435456 + Math.round(2147483648 * Math.random());
      })() : Me++, "0x" + Me.toString(16);
    })(), Q2 = this.we(e2, i2.toUriEncodedString());
    a(Qe, `Sending RPC '${e2}' ${M2}:`, Q2, s2);
    const L2 = { "google-cloud-resource-prefix": this.Pe, "x-goog-request-params": this.ye };
    this.ge(L2, V2, R2);
    const { host: U2 } = new URL(Q2), K2 = isCloudWorkstation(U2);
    return this.Fe(e2, Q2, L2, s2, K2).then((i3) => (a(Qe, `Received RPC '${e2}' ${M2}: `, i3), i3), (i3) => {
      throw __PRIVATE_logWarn(Qe, `RPC '${e2}' ${M2} failed with error: `, i3, "url: ", Q2, "request:", s2), i3;
    });
  }
  ve(e2, i2, s2, V2, R2, M2) {
    return this.be(e2, i2, s2, V2, R2);
  }
  ge(e2, i2, s2) {
    if (e2["X-Goog-Api-Client"] = (function __PRIVATE_getGoogApiClientValue() {
      return "gl-js/ fire/" + de;
    })(), e2["Content-Type"] = "text/plain", this.databaseInfo.appId && (e2["X-Firebase-GMPID"] = this.databaseInfo.appId), i2 && i2.headers.forEach((i3, s3) => e2[s3] = i3), s2 && s2.headers.forEach((i3, s3) => e2[s3] = i3), this.databaseInfo._customHeaders) for (const i3 of Object.keys(this.databaseInfo._customHeaders)) e2[i3] = this.databaseInfo._customHeaders[i3];
  }
  we(e2, i2) {
    const s2 = Le[e2];
    let V2 = `${this.Re}/v1/${i2}:${s2}`;
    return this.databaseInfo.apiKey && (V2 = `${V2}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`), V2;
  }
  terminate() {
  }
}
var qe, Ue, je, ze, $e, We, Ge, He;
function __PRIVATE_mapCodeFromHttpStatus(e2) {
  if (void 0 === e2) return st("RPC_ERROR", "HTTP error has no status"), ge;
  switch (e2) {
    case 200:
      return me;
    case 400:
      return Re;
    case 401:
      return Ae;
    case 403:
      return Ie;
    case 404:
      return Ee;
    case 409:
      return be;
    case 416:
      return we;
    case 429:
      return Pe;
    case 499:
      return pe;
    case 500:
      return ge;
    case 501:
      return ve;
    case 503:
      return xe;
    case 504:
      return ye;
    default:
      return e2 >= 200 && e2 < 300 ? me : e2 >= 400 && e2 < 500 ? Re : e2 >= 500 && e2 < 600 ? Se : ge;
  }
}
(Ue = qe || (qe = {}))[Ue.OK = 0] = "OK", Ue[Ue.CANCELLED = 1] = "CANCELLED", Ue[Ue.UNKNOWN = 2] = "UNKNOWN", Ue[Ue.INVALID_ARGUMENT = 3] = "INVALID_ARGUMENT", Ue[Ue.DEADLINE_EXCEEDED = 4] = "DEADLINE_EXCEEDED", Ue[Ue.NOT_FOUND = 5] = "NOT_FOUND", Ue[Ue.ALREADY_EXISTS = 6] = "ALREADY_EXISTS", Ue[Ue.PERMISSION_DENIED = 7] = "PERMISSION_DENIED", Ue[Ue.UNAUTHENTICATED = 16] = "UNAUTHENTICATED", Ue[Ue.RESOURCE_EXHAUSTED = 8] = "RESOURCE_EXHAUSTED", Ue[Ue.FAILED_PRECONDITION = 9] = "FAILED_PRECONDITION", Ue[Ue.ABORTED = 10] = "ABORTED", Ue[Ue.OUT_OF_RANGE = 11] = "OUT_OF_RANGE", Ue[Ue.UNIMPLEMENTED = 12] = "UNIMPLEMENTED", Ue[Ue.INTERNAL = 13] = "INTERNAL", Ue[Ue.UNAVAILABLE = 14] = "UNAVAILABLE", Ue[Ue.DATA_LOSS = 15] = "DATA_LOSS";
class __PRIVATE_FetchConnection extends __PRIVATE_RestConnection {
  xe(e2, i2) {
    throw new Error("Not supported by FetchConnection");
  }
  async Fe(e2, i2, s2, V2, R2) {
    var _a, _b, _c;
    const M2 = JSON.stringify(V2);
    let Q2;
    try {
      const e3 = { method: "POST", headers: s2, body: M2 };
      R2 && (e3.credentials = "include"), Q2 = await fetch(i2, e3);
    } catch (e3) {
      const i3 = e3, s3 = i3 == null ? void 0 : i3.message, V3 = (i3 == null ? void 0 : i3.cause) ? String(i3.cause) : void 0, R3 = (_b = (_a = s3 && V3 ? `${s3} (${V3})` : s3 != null ? s3 : V3) != null ? _a : i3 == null ? void 0 : i3.statusText) != null ? _b : String(e3);
      throw new k(__PRIVATE_mapCodeFromHttpStatus(i3 == null ? void 0 : i3.status), `Request failed with error: ${R3}`);
    }
    if (!Q2.ok) {
      let e3 = await Q2.json();
      Array.isArray(e3) && (e3 = e3[0]);
      const i3 = (_c = e3 == null ? void 0 : e3.error) == null ? void 0 : _c.message;
      throw new k(__PRIVATE_mapCodeFromHttpStatus(Q2.status), `Request failed with error: ${i3 != null ? i3 : Q2.statusText}`);
    }
    return Q2.json();
  }
}
class __PRIVATE_Base64DecodeError extends Error {
  constructor() {
    super(...arguments), this.name = "Base64DecodeError";
  }
}
class ByteString {
  constructor(e2) {
    this.binaryString = e2;
  }
  static fromBase64String(e2) {
    const i2 = (function __PRIVATE_decodeBase64(e3) {
      try {
        return atob(e3);
      } catch (e4) {
        throw "undefined" != typeof DOMException && e4 instanceof DOMException ? new __PRIVATE_Base64DecodeError("Invalid base64 string: " + e4) : e4;
      }
    })(e2);
    return new ByteString(i2);
  }
  static fromUint8Array(e2) {
    const i2 = (function __PRIVATE_binaryStringFromUint8Array(e3) {
      let i3 = "";
      for (let s2 = 0; s2 < e3.length; ++s2) i3 += String.fromCharCode(e3[s2]);
      return i3;
    })(e2);
    return new ByteString(i2);
  }
  [Symbol.iterator]() {
    let e2 = 0;
    return { next: () => e2 < this.binaryString.length ? { value: this.binaryString.charCodeAt(e2++), done: false } : { value: void 0, done: true } };
  }
  toBase64() {
    return (function __PRIVATE_encodeBase64(e2) {
      return btoa(e2);
    })(this.binaryString);
  }
  toUint8Array() {
    return (function __PRIVATE_uint8ArrayFromBinaryString(e2) {
      const i2 = new Uint8Array(e2.length);
      for (let s2 = 0; s2 < e2.length; s2++) i2[s2] = e2.charCodeAt(s2);
      return i2;
    })(this.binaryString);
  }
  approximateByteSize() {
    return 2 * this.binaryString.length;
  }
  compareTo(e2) {
    return __PRIVATE_primitiveComparator(this.binaryString, e2.binaryString);
  }
  isEqual(e2) {
    return this.binaryString === e2.binaryString;
  }
}
function __PRIVATE_objectSize(e2) {
  let i2 = 0;
  for (const s2 in e2) Object.prototype.hasOwnProperty.call(e2, s2) && i2++;
  return i2;
}
function forEach(e2, i2) {
  for (const s2 in e2) Object.prototype.hasOwnProperty.call(e2, s2) && i2(s2, e2[s2]);
}
ByteString.EMPTY_BYTE_STRING = new ByteString("");
class __PRIVATE_QuadrupleBuilder {
  constructor() {
    this.exponent = 0, this.De = /* @__PURE__ */ BigInt("0"), this.Ne = /* @__PURE__ */ BigInt("0"), this.Se = new Array(4).fill(/* @__PURE__ */ BigInt("0")), this.Ce = new Array(6).fill(/* @__PURE__ */ BigInt("0")), this.Be = new Array(6).fill(/* @__PURE__ */ BigInt("0")), this.Qe = new Array(6).fill(/* @__PURE__ */ BigInt("0")), this.Oe = new Array(12).fill(/* @__PURE__ */ BigInt("0"));
  }
  static Me(e2, i2) {
    let s2 = new __PRIVATE_QuadrupleBuilder();
    return s2.parse(e2, i2), s2;
  }
  parse(e2, i2) {
    i2 += e2.length - 1, this.exponent = 0, this.De = /* @__PURE__ */ BigInt("0"), this.Ne = /* @__PURE__ */ BigInt("0");
    let s2 = this.Qe, V2 = this.qe(e2, s2);
    if (0 == V2 && this.isEmpty(s2)) return;
    if ((i2 += V2) < __PRIVATE_QuadrupleBuilder.Le) return;
    if (i2 > __PRIVATE_QuadrupleBuilder.Ue) return void (this.exponent = Number(__PRIVATE_QuadrupleBuilder.$e));
    let R2 = this.ke(i2, s2);
    this.je(i2, R2, s2);
  }
  qe(e2, i2) {
    for (let e3 = 0; e3 < 6; e3++) i2[e3] = /* @__PURE__ */ BigInt("0");
    let s2 = 0;
    for (; s2 < e2.length && 0 == e2[s2]; ) s2 += 1;
    if (s2 == e2.length) return 0;
    let V2 = -s2;
    if (e2.length - s2 > __PRIVATE_QuadrupleBuilder.Ke) {
      let i3 = e2[__PRIVATE_QuadrupleBuilder.Ke] >= 5, R2 = new Array(__PRIVATE_QuadrupleBuilder.Ke).fill(0);
      for (let i4 = 0; i4 < __PRIVATE_QuadrupleBuilder.Ke; i4++) R2[i4] = e2[i4 + s2];
      i3 && (V2 += this.ze(R2)), e2 = R2, s2 = 0;
    }
    for (let V3 = e2.length - 1; V3 >= s2; V3--) i2[0] |= BigInt(e2[V3]) << /* @__PURE__ */ BigInt("32"), this.We(i2);
    return V2;
  }
  We(e2) {
    let i2 = e2.length;
    for (let s2 = 0; s2 < i2; s2++) {
      let V2 = e2[s2] % /* @__PURE__ */ BigInt("10");
      e2[s2] = e2[s2] / /* @__PURE__ */ BigInt("10"), s2 + 1 < i2 && (e2[s2 + 1] += V2 << /* @__PURE__ */ BigInt("32"));
    }
  }
  isEmpty(e2) {
    for (let i2 = 0; i2 < e2.length; i2++) if (/* @__PURE__ */ BigInt("0") != e2[i2]) return false;
    return true;
  }
  ze(e2) {
    for (let i2 = e2.length - 1; i2 >= 0; i2--) {
      if (9 != e2[i2]) return e2[i2] = e2[i2] + 1, 0;
      e2[i2] = 0;
    }
    return e2[0] = 1, 1;
  }
  ke(e2, i2) {
    let s2 = i2[0] << /* @__PURE__ */ BigInt("31") | i2[1] >> /* @__PURE__ */ BigInt("1"), V2 = Number(s2) / __PRIVATE_QuadrupleBuilder.Ge;
    return Math.floor(Number(e2) * __PRIVATE_QuadrupleBuilder.Je + this.log2(V2));
  }
  log2(e2) {
    return __PRIVATE_QuadrupleBuilder.He * Math.log(e2);
  }
  je(e2, i2, s2) {
    let V2 = this.Se;
    this.Ye(-i2, V2);
    let R2 = this.Oe;
    this.Xe(s2, V2, R2), this.Ze(R2), BigInt(V2[0]) != BigInt(-e2) && this.Ze(R2), i2 += this.et(R2), (i2 += __PRIVATE_QuadrupleBuilder.tt) <= 0 || (i2 += this.rt(R2), BigInt(i2) >= __PRIVATE_QuadrupleBuilder.$e ? this.exponent = Number(__PRIVATE_QuadrupleBuilder.$e) : (this.exponent = Number(i2), this.De = (R2[0] << /* @__PURE__ */ BigInt("32")) + R2[1] & /* @__PURE__ */ BigInt("0xffffffffffffffff"), this.Ne = (R2[2] << /* @__PURE__ */ BigInt("32")) + R2[3] & /* @__PURE__ */ BigInt("0xffffffffffffffff")));
  }
  Ye(e2, i2) {
    if (0 == e2) return void this.nt(__PRIVATE_QuadrupleBuilder.it[0], i2);
    let s2 = __PRIVATE_QuadrupleBuilder.it;
    e2 < 0 && (e2 = -e2, s2 = __PRIVATE_QuadrupleBuilder.st);
    let V2 = __PRIVATE_QuadrupleBuilder.ot, R2 = 32, M2 = true;
    for (; e2 > 0; ) e2 >= V2 && (M2 ? (this.nt(s2[R2], i2), M2 = false) : this.ut(i2, s2[R2], i2), e2 -= V2), R2 -= 1, V2 *= 0.5;
  }
  nt(e2, i2) {
    for (let s2 = 0; s2 < i2.length; s2++) i2[s2] = e2[s2];
  }
  ut(e2, i2, s2) {
    this._t(e2, i2, this.Oe);
    let V2 = this.ct(this.Oe);
    this.lt(this.Oe, s2), s2[0] = e2[0] + i2[0] + BigInt(V2);
  }
  _t(e2, i2, s2) {
    for (let e3 = 0; e3 < s2.length; e3++) s2[e3] = /* @__PURE__ */ BigInt("0");
    this.ft(e2, this.Ce), this.ft(i2, this.Be);
    for (let e3 = 5; e3 >= 0; e3--) for (let i3 = 5; i3 >= 0; i3--) {
      let V2 = this.Ce[e3] * this.Be[i3];
      s2[i3 + e3 + 1] = s2[i3 + e3 + 1] + (V2 & __PRIVATE_QuadrupleBuilder.ht) & /* @__PURE__ */ BigInt("0xffffffffffffffff"), s2[i3 + e3] = s2[i3 + e3] + (V2 >> /* @__PURE__ */ BigInt("32")) & /* @__PURE__ */ BigInt("0xffffffffffffffff");
    }
    for (let e3 = 11; e3 >= 1; e3--) s2[e3 - 1] = s2[e3 - 1] + (s2[e3] >> /* @__PURE__ */ BigInt("32")) & /* @__PURE__ */ BigInt("0xffffffffffffffff"), s2[e3] &= __PRIVATE_QuadrupleBuilder.ht;
  }
  ct(e2) {
    let i2 = 0;
    for (; this.dt(e2); ) this.Ze(e2), i2 -= 1;
    return i2;
  }
  dt(e2) {
    if (e2[0] < /* @__PURE__ */ BigInt("0x19999999")) return true;
    if (e2[0] > /* @__PURE__ */ BigInt("0x19999999")) return false;
    for (let i2 = 1; i2 < e2.length; i2++) {
      if (e2[i2] < /* @__PURE__ */ BigInt("0x99999999")) return true;
      if (e2[i2] > /* @__PURE__ */ BigInt("0x99999999")) return false;
    }
    return false;
  }
  Xe(e2, i2, s2) {
    for (let e3 = 0; e3 < s2.length; e3++) s2[e3] = /* @__PURE__ */ BigInt("0");
    let V2 = this.Be;
    this.ft(i2, V2);
    let R2 = e2.length;
    for (let i3 = R2 - 1; i3 >= 0; i3--) for (let M2 = R2 - 1; M2 >= 0; M2--) {
      let R3 = e2[i3] * V2[M2];
      s2[M2 + i3 + 1] = s2[M2 + i3 + 1] + (R3 & __PRIVATE_QuadrupleBuilder.ht) & /* @__PURE__ */ BigInt("0xffffffffffffffff"), s2[M2 + i3] = s2[M2 + i3] + (R3 >> /* @__PURE__ */ BigInt("32")) & /* @__PURE__ */ BigInt("0xffffffffffffffff");
    }
    for (let e3 = 11; e3 >= 1; e3--) s2[e3 - 1] = s2[e3 - 1] + (s2[e3] >> /* @__PURE__ */ BigInt("32")) & /* @__PURE__ */ BigInt("0xffffffffffffffff"), s2[e3] &= __PRIVATE_QuadrupleBuilder.ht;
  }
  Ze(e2) {
    let i2 = e2.length - 1;
    e2[0] &= __PRIVATE_QuadrupleBuilder.ht, e2[i2] *= /* @__PURE__ */ BigInt("10");
    for (let s2 = i2 - 1; s2 >= 0; s2--) e2[s2] = /* @__PURE__ */ BigInt("10") * e2[s2] + (e2[s2 + 1] >> /* @__PURE__ */ BigInt("32")) & /* @__PURE__ */ BigInt("0xffffffffffffffff"), e2[s2 + 1] &= __PRIVATE_QuadrupleBuilder.ht;
  }
  et(e2) {
    let i2 = 31 - __PRIVATE_QuadrupleBuilder.Et(e2[0]);
    return 0 != i2 && this.Vt(e2, i2), i2;
  }
  rt(e2) {
    return this.Tt(e2, 5, /* @__PURE__ */ BigInt("100")), this.Tt(e2, 4, /* @__PURE__ */ BigInt("0x80000000")), /* @__PURE__ */ BigInt("0") != (e2[0] & __PRIVATE_QuadrupleBuilder.It << /* @__PURE__ */ BigInt("1")) ? (this.Vt(e2, 1), 1) : 0;
  }
  lt(e2, i2) {
    i2[1] = (e2[0] << /* @__PURE__ */ BigInt("32")) + e2[1], i2[2] = (e2[2] << /* @__PURE__ */ BigInt("32")) + e2[3], i2[3] = (e2[4] << /* @__PURE__ */ BigInt("32")) + e2[5];
  }
  ft(e2, i2) {
    i2[0] = e2[1] >> /* @__PURE__ */ BigInt("32"), i2[1] = e2[1] & __PRIVATE_QuadrupleBuilder.ht, i2[2] = e2[2] >> /* @__PURE__ */ BigInt("32"), i2[3] = e2[2] & __PRIVATE_QuadrupleBuilder.ht, i2[4] = e2[3] >> /* @__PURE__ */ BigInt("32"), i2[5] = e2[3] & __PRIVATE_QuadrupleBuilder.ht;
  }
  Vt(e2, i2) {
    let s2 = e2.length - 1, V2 = BigInt(32 - Math.abs(i2));
    if (i2 > 0) {
      let R2 = BigInt(i2);
      for (let i3 = s2 + 1 - 1; i3 >= 1; i3--) e2[i3] = e2[i3] >> R2 | e2[i3 - 1] << V2 & __PRIVATE_QuadrupleBuilder.ht;
      e2[0] = e2[0] >> R2;
    } else if (i2 < 0) {
      let R2 = BigInt(-i2);
      e2[0] = /* @__PURE__ */ BigInt("0xffffffffffffffff") & (e2[0] << R2 | e2[1] >> V2);
      for (let i3 = 1; i3 < s2; i3++) e2[i3] = /* @__PURE__ */ BigInt("0xffffffffffffffff") & (e2[i3] << R2 & __PRIVATE_QuadrupleBuilder.ht | e2[i3 + 1] >> V2);
      e2[s2] = e2[s2] << R2 & __PRIVATE_QuadrupleBuilder.ht;
    }
  }
  Tt(e2, i2, s2) {
    let V2 = i2;
    e2[V2] = e2[V2] + s2 & /* @__PURE__ */ BigInt("0xffffffffffffffff");
    for (let i3 = V2 + 1 - 1; i3 >= 1 && /* @__PURE__ */ BigInt("0") != (e2[i3] & __PRIVATE_QuadrupleBuilder.It); i3--) e2[i3] &= __PRIVATE_QuadrupleBuilder.ht, e2[i3 - 1] += /* @__PURE__ */ BigInt("1");
  }
  static Et(e2) {
    let i2 = Number(e2 >> /* @__PURE__ */ BigInt("32"));
    return 0 == i2 ? 32 + Math.clz32(Number(BigInt.asUintN(32, e2))) : Math.clz32(i2);
  }
}
__PRIVATE_QuadrupleBuilder.Ke = 59, __PRIVATE_QuadrupleBuilder.Ue = 646456993, __PRIVATE_QuadrupleBuilder.Le = -646457032, __PRIVATE_QuadrupleBuilder.Ge = 922337203685477600, __PRIVATE_QuadrupleBuilder.At = /* @__PURE__ */ BigInt("0x8000000000000000"), __PRIVATE_QuadrupleBuilder.ot = 2147483648, __PRIVATE_QuadrupleBuilder.ht = /* @__PURE__ */ BigInt("0x00000000ffffffff"), __PRIVATE_QuadrupleBuilder.It = /* @__PURE__ */ BigInt("0xffffffff00000000"), __PRIVATE_QuadrupleBuilder.Je = Math.log(10) / Math.log(2), __PRIVATE_QuadrupleBuilder.He = 1 / Math.log(2), __PRIVATE_QuadrupleBuilder.tt = 2147483647, __PRIVATE_QuadrupleBuilder.$e = /* @__PURE__ */ BigInt("0xffffffff"), __PRIVATE_QuadrupleBuilder.it = [[/* @__PURE__ */ BigInt("1"), /* @__PURE__ */ BigInt("0x1999999999999999"), /* @__PURE__ */ BigInt("0x9999999999999999"), /* @__PURE__ */ BigInt("0x999999999999999a")], [/* @__PURE__ */ BigInt("1"), /* @__PURE__ */ BigInt("0x3333333333333333"), /* @__PURE__ */ BigInt("0x3333333333333333"), /* @__PURE__ */ BigInt("0x3333333333333334")], [/* @__PURE__ */ BigInt("1"), /* @__PURE__ */ BigInt("0x6666666666666666"), /* @__PURE__ */ BigInt("0x6666666666666666"), /* @__PURE__ */ BigInt("0x6666666666666667")], [/* @__PURE__ */ BigInt("2"), /* @__PURE__ */ BigInt("0x28f5c28f5c28f5c2"), /* @__PURE__ */ BigInt("0x8f5c28f5c28f5c28"), /* @__PURE__ */ BigInt("0xf5c28f5c28f5c290")], [/* @__PURE__ */ BigInt("3"), /* @__PURE__ */ BigInt("0x4189374bc6a7ef9d"), /* @__PURE__ */ BigInt("0xb22d0e5604189374"), /* @__PURE__ */ BigInt("0xbc6a7ef9db22d0e6")], [/* @__PURE__ */ BigInt("5"), /* @__PURE__ */ BigInt("0xa7c5ac471b478423"), /* @__PURE__ */ BigInt("0x0fcf80dc33721d53"), /* @__PURE__ */ BigInt("0xcddd6e04c0592104")], [/* @__PURE__ */ BigInt("10"), /* @__PURE__ */ BigInt("0x6df37f675ef6eadf"), /* @__PURE__ */ BigInt("0x5ab9a2072d44268d"), /* @__PURE__ */ BigInt("0x97df837e6748956e")], [/* @__PURE__ */ BigInt("20"), /* @__PURE__ */ BigInt("0x2f394219248446ba"), /* @__PURE__ */ BigInt("0xa23d2ec729af3d61"), /* @__PURE__ */ BigInt("0x0607aa0167dd94cb")], [/* @__PURE__ */ BigInt("39"), /* @__PURE__ */ BigInt("0x571cbec554b60dbb"), /* @__PURE__ */ BigInt("0xd5f64baf0506840d"), /* @__PURE__ */ BigInt("0x451db70d5904029b")], [/* @__PURE__ */ BigInt("78"), /* @__PURE__ */ BigInt("0x1da48ce468e7c702"), /* @__PURE__ */ BigInt("0x6520247d3556476d"), /* @__PURE__ */ BigInt("0x1469caf6db224cfa")], [/* @__PURE__ */ BigInt("155"), /* @__PURE__ */ BigInt("0x2252f0e5b39769dc"), /* @__PURE__ */ BigInt("0x9ae2eea30ca3ade0"), /* @__PURE__ */ BigInt("0xeeaa3c08dfe84e30")], [/* @__PURE__ */ BigInt("309"), /* @__PURE__ */ BigInt("0x2e055c9a3f6ba793"), /* @__PURE__ */ BigInt("0x16583a816eb60a59"), /* @__PURE__ */ BigInt("0x22c4b0826cf1ebf7")], [/* @__PURE__ */ BigInt("617"), /* @__PURE__ */ BigInt("0x52bb45e9cf23f17f"), /* @__PURE__ */ BigInt("0x7688c07606e50364"), /* @__PURE__ */ BigInt("0xb34479aa9d449a57")], [/* @__PURE__ */ BigInt("1234"), /* @__PURE__ */ BigInt("0x1abc81c8ff5f846c"), /* @__PURE__ */ BigInt("0x8f5e3c9853e38c97"), /* @__PURE__ */ BigInt("0x45060097f3bf9296")], [/* @__PURE__ */ BigInt("2467"), /* @__PURE__ */ BigInt("0x1bec53b510daa7b4"), /* @__PURE__ */ BigInt("0x48369ed77dbb0eb1"), /* @__PURE__ */ BigInt("0x3b05587b2187b41e")], [/* @__PURE__ */ BigInt("4933"), /* @__PURE__ */ BigInt("0x1e75063a5ba91326"), /* @__PURE__ */ BigInt("0x8abfb8e460016ae3"), /* @__PURE__ */ BigInt("0x28008702d29e8a3c")], [/* @__PURE__ */ BigInt("9865"), /* @__PURE__ */ BigInt("0x243c5d8bb5c5fa55"), /* @__PURE__ */ BigInt("0x40c6d248c5881915"), /* @__PURE__ */ BigInt("0x4c0fd99fd5befc22")], [/* @__PURE__ */ BigInt("19729"), /* @__PURE__ */ BigInt("0x334a5570c3f4ef3c"), /* @__PURE__ */ BigInt("0xa13c36c43f979c90"), /* @__PURE__ */ BigInt("0xda7ac473555fb7a8")], [/* @__PURE__ */ BigInt("39457"), /* @__PURE__ */ BigInt("0x66c304445dd98f3b"), /* @__PURE__ */ BigInt("0xa8c293a20e47a41b"), /* @__PURE__ */ BigInt("0x4c5b03dc12604964")], [/* @__PURE__ */ BigInt("78914"), /* @__PURE__ */ BigInt("0x293ffbf5fb028cc4"), /* @__PURE__ */ BigInt("0x89d3e5ff44238406"), /* @__PURE__ */ BigInt("0x369a339e1bfe8c9b")], [/* @__PURE__ */ BigInt("157827"), /* @__PURE__ */ BigInt("0x427792fbb68e5d20"), /* @__PURE__ */ BigInt("0x7b297cd9fc154b62"), /* @__PURE__ */ BigInt("0xf09142114aa9a20c")], [/* @__PURE__ */ BigInt("315653"), /* @__PURE__ */ BigInt("0xac92bc65ad5c08fc"), /* @__PURE__ */ BigInt("0x00beeb115a566c19"), /* @__PURE__ */ BigInt("0x4ba882d8a4622437")], [/* @__PURE__ */ BigInt("631306"), /* @__PURE__ */ BigInt("0x745581440f92e80e"), /* @__PURE__ */ BigInt("0x4da822cf7f896f41"), /* @__PURE__ */ BigInt("0x509d598678164ecd")], [/* @__PURE__ */ BigInt("1262612"), /* @__PURE__ */ BigInt("0x34dd99b4c69523a5"), /* @__PURE__ */ BigInt("0x64bc2e8f0d8b1044"), /* @__PURE__ */ BigInt("0xb03b1c96da5dd349")], [/* @__PURE__ */ BigInt("2525223"), /* @__PURE__ */ BigInt("0x6d2bbea9d6d25a08"), /* @__PURE__ */ BigInt("0xa0a4606a88e96b70"), /* @__PURE__ */ BigInt("0x182063bbc2fe8520")], [/* @__PURE__ */ BigInt("5050446"), /* @__PURE__ */ BigInt("0x2e8e47d63bfdd6e3"), /* @__PURE__ */ BigInt("0x2b55fa8976eaa3e9"), /* @__PURE__ */ BigInt("0x1a6b9d3086412a73")], [/* @__PURE__ */ BigInt("10100891"), /* @__PURE__ */ BigInt("0x54aa68efa1d719df"), /* @__PURE__ */ BigInt("0xd8505806612c5c8f"), /* @__PURE__ */ BigInt("0xad068837fee8b43a")], [/* @__PURE__ */ BigInt("20201782"), /* @__PURE__ */ BigInt("0x1c00464ccb7bae77"), /* @__PURE__ */ BigInt("0x9e3877784c77982c"), /* @__PURE__ */ BigInt("0xd94af3b61717404f")], [/* @__PURE__ */ BigInt("40403563"), /* @__PURE__ */ BigInt("0x1ea099c8be2b6cd0"), /* @__PURE__ */ BigInt("0x8bfb6d539fa50466"), /* @__PURE__ */ BigInt("0x6d3bc37e69a84218")], [/* @__PURE__ */ BigInt("80807125"), /* @__PURE__ */ BigInt("0x24a457f466ce8d18"), /* @__PURE__ */ BigInt("0xf2c8f3b81bc6bb59"), /* @__PURE__ */ BigInt("0xa78c757692e02d49")], [/* @__PURE__ */ BigInt("161614249"), /* @__PURE__ */ BigInt("0x347256677aba6b53"), /* @__PURE__ */ BigInt("0x3fbf90d30611a67c"), /* @__PURE__ */ BigInt("0x1e039d87e0bdb32b")], [/* @__PURE__ */ BigInt("323228497"), /* @__PURE__ */ BigInt("0x6b727daf0fd3432a"), /* @__PURE__ */ BigInt("0x71f71121f9e4200f"), /* @__PURE__ */ BigInt("0x8fcd9942d486c10c")], [/* @__PURE__ */ BigInt("646456994"), /* @__PURE__ */ BigInt("0x2d18e84484d91f78"), /* @__PURE__ */ BigInt("0x4079bfe7829dec6f"), /* @__PURE__ */ BigInt("0x21551643e365abc6")]], __PRIVATE_QuadrupleBuilder.st = [[/* @__PURE__ */ BigInt("1"), /* @__PURE__ */ BigInt("0x1999999999999999"), /* @__PURE__ */ BigInt("0x9999999999999999"), /* @__PURE__ */ BigInt("0x999999999999999a")], [/* @__PURE__ */ BigInt("0"), /* @__PURE__ */ BigInt("0x8000000000000000"), /* @__PURE__ */ BigInt("0x0000000000000000"), /* @__PURE__ */ BigInt("0x0000000000000000")], [/* @__PURE__ */ BigInt("0"), /* @__PURE__ */ BigInt("0x4000000000000000"), /* @__PURE__ */ BigInt("0x0000000000000000"), /* @__PURE__ */ BigInt("0x0000000000000001")], [-/* @__PURE__ */ BigInt("1"), /* @__PURE__ */ BigInt("0xa000000000000000"), /* @__PURE__ */ BigInt("0x0000000000000000"), /* @__PURE__ */ BigInt("0x0000000000000000")], [-/* @__PURE__ */ BigInt("2"), /* @__PURE__ */ BigInt("0x6400000000000000"), /* @__PURE__ */ BigInt("0x0000000000000000"), /* @__PURE__ */ BigInt("0x0000000000000000")], [-/* @__PURE__ */ BigInt("4"), /* @__PURE__ */ BigInt("0x2710000000000000"), /* @__PURE__ */ BigInt("0x0000000000000000"), /* @__PURE__ */ BigInt("0x0000000000000001")], [-/* @__PURE__ */ BigInt("9"), /* @__PURE__ */ BigInt("0x3b9aca0000000000"), /* @__PURE__ */ BigInt("0x0000000000000000"), /* @__PURE__ */ BigInt("0x0000000000000001")], [-/* @__PURE__ */ BigInt("19"), /* @__PURE__ */ BigInt("0x8ac7230489e80000"), /* @__PURE__ */ BigInt("0x0000000000000000"), /* @__PURE__ */ BigInt("0x0000000000000000")], [-/* @__PURE__ */ BigInt("38"), /* @__PURE__ */ BigInt("0x4b3b4ca85a86c47a"), /* @__PURE__ */ BigInt("0x098a224000000000"), /* @__PURE__ */ BigInt("0x0000000000000001")], [-/* @__PURE__ */ BigInt("77"), /* @__PURE__ */ BigInt("0xdd15fe86affad912"), /* @__PURE__ */ BigInt("0x49ef0eb713f39ebe"), /* @__PURE__ */ BigInt("0xaa987b6e6fd2a002")], [-/* @__PURE__ */ BigInt("154"), /* @__PURE__ */ BigInt("0xbeeefb584aff8603"), /* @__PURE__ */ BigInt("0xaafb550ffacfd8fa"), /* @__PURE__ */ BigInt("0x5ca47e4f88d45371")], [-/* @__PURE__ */ BigInt("308"), /* @__PURE__ */ BigInt("0x8e679c2f5e44ff8f"), /* @__PURE__ */ BigInt("0x570f09eaa7ea7648"), /* @__PURE__ */ BigInt("0x5961db50c6d2b888")], [-/* @__PURE__ */ BigInt("616"), /* @__PURE__ */ BigInt("0x4f371b3399fc2ab0"), /* @__PURE__ */ BigInt("0x8170041c9feb05aa"), /* @__PURE__ */ BigInt("0xc7c343447c75bcf6")], [-/* @__PURE__ */ BigInt("1233"), /* @__PURE__ */ BigInt("0xf51e928179013fd3"), /* @__PURE__ */ BigInt("0xde4bd12cde4d985c"), /* @__PURE__ */ BigInt("0x4a573ca6f94bff14")], [-/* @__PURE__ */ BigInt("2466"), /* @__PURE__ */ BigInt("0xeab388127bccaff7"), /* @__PURE__ */ BigInt("0x1667639142b9fbae"), /* @__PURE__ */ BigInt("0x775ec9995e1039fb")], [-/* @__PURE__ */ BigInt("4932"), /* @__PURE__ */ BigInt("0xd72cb2a95c7ef6cc"), /* @__PURE__ */ BigInt("0xe81bf1e825ba7515"), /* @__PURE__ */ BigInt("0xc2feb521d6cb5dcd")], [-/* @__PURE__ */ BigInt("9864"), /* @__PURE__ */ BigInt("0xb4dc1be6604502dc"), /* @__PURE__ */ BigInt("0xd491079b8eef6535"), /* @__PURE__ */ BigInt("0x578d3965d24de84d")], [-/* @__PURE__ */ BigInt("19728"), /* @__PURE__ */ BigInt("0x7fc6447bee60ea43"), /* @__PURE__ */ BigInt("0x2548da5c8b125b27"), /* @__PURE__ */ BigInt("0x5f42d1142f41d349")], [-/* @__PURE__ */ BigInt("39456"), /* @__PURE__ */ BigInt("0x3fc65180f88af8fb"), /* @__PURE__ */ BigInt("0x6a6915f383349413"), /* @__PURE__ */ BigInt("0x063c3708b6ceb291")], [-/* @__PURE__ */ BigInt("78913"), /* @__PURE__ */ BigInt("0x9ee0197c8dcd55bf"), /* @__PURE__ */ BigInt("0x2b2b9b942c38f4a2"), /* @__PURE__ */ BigInt("0x0f8ba634e9c706ae")], [-/* @__PURE__ */ BigInt("157826"), /* @__PURE__ */ BigInt("0x629963a25b8b2d79"), /* @__PURE__ */ BigInt("0xd00b9d2286f70876"), /* @__PURE__ */ BigInt("0xe97004700c3644fc")], [-/* @__PURE__ */ BigInt("315652"), /* @__PURE__ */ BigInt("0x25f9cc308ceef4f3"), /* @__PURE__ */ BigInt("0x40f19543911a4546"), /* @__PURE__ */ BigInt("0xa2cd389452cfc366")], [-/* @__PURE__ */ BigInt("631305"), /* @__PURE__ */ BigInt("0x385597b0d47e76b8"), /* @__PURE__ */ BigInt("0x1b9f67e103bf2329"), /* @__PURE__ */ BigInt("0xc3119848595985f7")], [-/* @__PURE__ */ BigInt("1262611"), /* @__PURE__ */ BigInt("0x7bf795d276c12f66"), /* @__PURE__ */ BigInt("0x66a61d62a446659a"), /* @__PURE__ */ BigInt("0xa1a4d73bebf093d5")], [-/* @__PURE__ */ BigInt("2525222"), /* @__PURE__ */ BigInt("0x3c07d96ab1ed7799"), /* @__PURE__ */ BigInt("0xcb7355c22cc05ac0"), /* @__PURE__ */ BigInt("0x4ffc0ab73b1f6a49")], [-/* @__PURE__ */ BigInt("5050445"), /* @__PURE__ */ BigInt("0x8cc4cd8c3edefb9a"), /* @__PURE__ */ BigInt("0x6c8ff86a90a97e0c"), /* @__PURE__ */ BigInt("0x166cfddbf98b71bf")], [-/* @__PURE__ */ BigInt("10100890"), /* @__PURE__ */ BigInt("0x4d67d81cc88e1228"), /* @__PURE__ */ BigInt("0x1d7cfb06666b79b3"), /* @__PURE__ */ BigInt("0x7b916728aaa4e70d")], [-/* @__PURE__ */ BigInt("20201781"), /* @__PURE__ */ BigInt("0xea0c55494e7a552d"), /* @__PURE__ */ BigInt("0xb88cb9484bb86c61"), /* @__PURE__ */ BigInt("0x8d44893c610bb7df")], [-/* @__PURE__ */ BigInt("40403562"), /* @__PURE__ */ BigInt("0xd5fa8c821ec0c24a"), /* @__PURE__ */ BigInt("0xa80e46e764e0f8b0"), /* @__PURE__ */ BigInt("0xa7276bfa432fac7e")], [-/* @__PURE__ */ BigInt("80807124"), /* @__PURE__ */ BigInt("0xb2dae307426f6791"), /* @__PURE__ */ BigInt("0xc970b82f58b12918"), /* @__PURE__ */ BigInt("0x0472592f7f39190e")], [-/* @__PURE__ */ BigInt("161614248"), /* @__PURE__ */ BigInt("0x7cf51edd8a15f1c9"), /* @__PURE__ */ BigInt("0x656dab3498f8e697"), /* @__PURE__ */ BigInt("0x12daa2a80e53c807")], [-/* @__PURE__ */ BigInt("323228496"), /* @__PURE__ */ BigInt("0x3cfe609ab5883c50"), /* @__PURE__ */ BigInt("0xbec8b5d22b198871"), /* @__PURE__ */ BigInt("0xe18477703b4622b4")], [-/* @__PURE__ */ BigInt("646456993"), /* @__PURE__ */ BigInt("0x9152447b9d7cda9a"), /* @__PURE__ */ BigInt("0x3b4d3f6110d77aad"), /* @__PURE__ */ BigInt("0xfa81bad1c394adb4")]];
class __PRIVATE_Quadruple {
  constructor(e2, i2, s2, V2) {
    this.negative = e2, this.Rt = i2, this.De = s2, this.Ne = V2;
  }
  exponent() {
    return this.Rt - __PRIVATE_QuadrupleBuilder.tt;
  }
  Pt() {
    return 0 === this.Rt && /* @__PURE__ */ BigInt("0") === this.De && /* @__PURE__ */ BigInt("0") === this.Ne;
  }
  yt() {
    return this.Rt === __classPrivateFieldGet(__PRIVATE_Quadruple, je, "f", ze) && /* @__PURE__ */ BigInt("0") === this.De && /* @__PURE__ */ BigInt("0") === this.Ne;
  }
  isNaN() {
    return this.Rt === __classPrivateFieldGet(__PRIVATE_Quadruple, je, "f", ze) && !(/* @__PURE__ */ BigInt("0") === this.De && /* @__PURE__ */ BigInt("0") === this.Ne);
  }
  compareTo(e2) {
    if (this.isNaN()) return e2.isNaN() ? 0 : 1;
    if (e2.isNaN()) return -1;
    let i2, s2;
    if (this.negative) {
      if (!e2.negative) return -1;
      i2 = 1, s2 = -1;
    } else {
      if (e2.negative) return 1;
      i2 = -1, s2 = 1;
    }
    return this.Rt < e2.Rt ? i2 : this.Rt > e2.Rt ? s2 : this.De < e2.De ? i2 : this.De > e2.De ? s2 : this.Ne < e2.Ne ? i2 : this.Ne > e2.Ne ? s2 : 0;
  }
  debug() {
    return (this.negative ? "+" : "-") + __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", $e).call(__PRIVATE_Quadruple, this.De) + __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", $e).call(__PRIVATE_Quadruple, this.Ne) + "*2^" + this.exponent();
  }
  static fromNumber(e2) {
    if (isNaN(e2)) return __PRIVATE_Quadruple.NaN;
    if (!isFinite(e2)) return e2 < 0 ? __PRIVATE_Quadruple.bt : __PRIVATE_Quadruple.wt;
    if (0 === e2) return Math.sign(1 / e2) > 0 ? __PRIVATE_Quadruple.gt : __PRIVATE_Quadruple.Ft;
    const i2 = new DataView(new ArrayBuffer(8));
    i2.setFloat64(0, e2);
    const s2 = i2.getBigUint64(0);
    let V2 = BigInt.asUintN(64, s2 << /* @__PURE__ */ BigInt("12")), R2 = 2047 & Number(s2 >> /* @__PURE__ */ BigInt("52"));
    if (0 === R2) {
      const e3 = __PRIVATE_QuadrupleBuilder.Et(V2);
      V2 = e3 < 63 ? V2 << BigInt(e3 + 1) : /* @__PURE__ */ BigInt("0"), R2 = -e3;
    }
    return new __PRIVATE_Quadruple(e2 < 0, __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", He).call(__PRIVATE_Quadruple, R2 - 1023), V2, /* @__PURE__ */ BigInt("0"));
  }
  static fromString(e2) {
    if ("NaN" === e2) return __PRIVATE_Quadruple.NaN;
    if ("-Infinity" === e2) return __PRIVATE_Quadruple.bt;
    if ("Infinity" === e2 || "+Infinity" === e2) return __PRIVATE_Quadruple.wt;
    const i2 = new Array(e2.length).fill(0);
    let s2 = 0, V2 = 0, R2 = 0, M2 = false;
    for ("-" === e2[s2] ? (M2 = true, s2++) : "+" === e2[s2] && s2++; __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", We).call(__PRIVATE_Quadruple, e2, s2); ) i2[V2++] = __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", Ge).call(__PRIVATE_Quadruple, e2, s2++);
    if ("." === e2[s2]) {
      const M3 = ++s2;
      for (; __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", We).call(__PRIVATE_Quadruple, e2, s2); ) i2[V2++] = __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", Ge).call(__PRIVATE_Quadruple, e2, s2++);
      R2 = M3 - s2;
    }
    if ("e" === e2[s2] || "E" === e2[s2]) {
      let i3 = 0;
      s2++;
      let V3 = 1;
      "-" === e2[s2] ? (V3 = -1, s2++) : "+" === e2[s2] && s2++;
      const M3 = s2;
      for (; __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", We).call(__PRIVATE_Quadruple, e2, s2); ) if (i3 = 10 * i3 + __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", Ge).call(__PRIVATE_Quadruple, e2, s2++), s2 - M3 > 9) throw new Error("Exponent too large " + e2);
      if (s2 === M3) throw new Error("Invalid number " + e2);
      R2 += i3 * V3;
    }
    if (0 === V2 || s2 !== e2.length) throw new Error("Invalid number " + e2);
    const Q2 = __PRIVATE_QuadrupleBuilder.Me(i2.slice(0, V2), R2);
    return new __PRIVATE_Quadruple(M2, Q2.exponent, Q2.De, Q2.Ne);
  }
}
je = __PRIVATE_Quadruple, $e = function ___PRIVATE_Quadruple_hex(e2) {
  return e2.toString(16).padStart(16, "0");
}, We = function ___PRIVATE_Quadruple_isDigit(e2, i2) {
  const s2 = e2.codePointAt(i2);
  return void 0 !== s2 && s2 >= 48 && s2 <= 57;
}, Ge = function ___PRIVATE_Quadruple_digit(e2, i2) {
  return e2.codePointAt(i2) - 48;
}, He = function ___PRIVATE_Quadruple_bias(e2) {
  return e2 + __PRIVATE_QuadrupleBuilder.tt;
}, ze = { value: Number(__PRIVATE_QuadrupleBuilder.$e) }, __PRIVATE_Quadruple.gt = new __PRIVATE_Quadruple(false, 0, /* @__PURE__ */ BigInt("0"), /* @__PURE__ */ BigInt("0")), __PRIVATE_Quadruple.Ft = new __PRIVATE_Quadruple(true, 0, /* @__PURE__ */ BigInt("0"), /* @__PURE__ */ BigInt("0")), __PRIVATE_Quadruple.NaN = new __PRIVATE_Quadruple(false, __classPrivateFieldGet(__PRIVATE_Quadruple, je, "f", ze), /* @__PURE__ */ BigInt("1") << /* @__PURE__ */ BigInt("63"), /* @__PURE__ */ BigInt("0")), __PRIVATE_Quadruple.bt = new __PRIVATE_Quadruple(true, __classPrivateFieldGet(__PRIVATE_Quadruple, je, "f", ze), /* @__PURE__ */ BigInt("0"), /* @__PURE__ */ BigInt("0")), __PRIVATE_Quadruple.wt = new __PRIVATE_Quadruple(false, __classPrivateFieldGet(__PRIVATE_Quadruple, je, "f", ze), /* @__PURE__ */ BigInt("0"), /* @__PURE__ */ BigInt("0")), new __PRIVATE_Quadruple(true, __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", He).call(__PRIVATE_Quadruple, 63), /* @__PURE__ */ BigInt("0"), /* @__PURE__ */ BigInt("0")), new __PRIVATE_Quadruple(false, __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", He).call(__PRIVATE_Quadruple, 0), /* @__PURE__ */ BigInt("0"), /* @__PURE__ */ BigInt("0")), new __PRIVATE_Quadruple(true, __classPrivateFieldGet(__PRIVATE_Quadruple, je, "m", He).call(__PRIVATE_Quadruple, 0), /* @__PURE__ */ BigInt("0"), /* @__PURE__ */ BigInt("0"));
const Ke = new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);
function __PRIVATE_normalizeTimestamp(e2) {
  if ($(!!e2, 39018), "string" == typeof e2) {
    let i2 = 0;
    const s2 = Ke.exec(e2);
    if ($(!!s2, 46558, { timestamp: e2 }), s2[1]) {
      let e3 = s2[1];
      e3 = (e3 + "000000000").substr(0, 9), i2 = Number(e3);
    }
    const V2 = new Date(e2);
    return { seconds: Math.floor(V2.getTime() / 1e3), nanos: i2 };
  }
  return { seconds: __PRIVATE_normalizeNumber(e2.seconds), nanos: __PRIVATE_normalizeNumber(e2.nanos) };
}
function __PRIVATE_normalizeNumber(e2) {
  return "number" == typeof e2 ? e2 : "string" == typeof e2 ? Number(e2) : 0;
}
function __PRIVATE_normalizeByteString(e2) {
  return "string" == typeof e2 ? ByteString.fromBase64String(e2) : ByteString.fromUint8Array(e2);
}
function property(e2, i2) {
  const s2 = { typeString: e2 };
  return i2 && (s2.value = i2), s2;
}
function __PRIVATE_validateJSON(e2, i2) {
  if (!E(e2)) throw new k(Te, "JSON must be an object");
  let s2;
  for (const V2 in i2) if (i2[V2]) {
    const R2 = i2[V2].typeString, M2 = "value" in i2[V2] ? { value: i2[V2].value } : void 0, Q2 = i2[V2].optional;
    if (!(V2 in e2)) {
      if (Q2) continue;
      s2 = `JSON missing required field: '${V2}'`;
      break;
    }
    const L2 = e2[V2];
    if (R2 && typeof L2 !== R2) {
      s2 = `JSON field '${V2}' must be a ${R2}.`;
      break;
    }
    if (void 0 !== M2 && L2 !== M2.value) {
      s2 = `Expected '${V2}' field to equal '${M2.value}'`;
      break;
    }
  }
  if (s2) throw new k(Te, s2);
  return true;
}
const Je = -62135596800, Ye = 1e6;
class Timestamp {
  static now() {
    return Timestamp.fromMillis(Date.now());
  }
  static fromDate(e2) {
    return Timestamp.fromMillis(e2.getTime());
  }
  static fromMillis(e2) {
    const i2 = Math.floor(e2 / 1e3), s2 = Math.floor((e2 - 1e3 * i2) * Ye);
    return new Timestamp(i2, s2);
  }
  static fromInstant(e2) {
    if (!e2 || "bigint" != typeof e2.vt) throw new k(Te, "Invalid Temporal.Instant object provided.");
    return Timestamp._fromEpochNanoseconds(e2.vt);
  }
  static _fromEpochNanoseconds(e2) {
    let i2, s2;
    if (e2 >= /* @__PURE__ */ BigInt("0")) i2 = Number(e2 / /* @__PURE__ */ BigInt("1000000000")), s2 = Number(e2 % /* @__PURE__ */ BigInt("1000000000"));
    else {
      const V2 = e2 % /* @__PURE__ */ BigInt("1000000000");
      /* @__PURE__ */ BigInt("0") === V2 ? (i2 = Number(e2 / /* @__PURE__ */ BigInt("1000000000")), s2 = 0) : (i2 = Number(e2 / /* @__PURE__ */ BigInt("1000000000") - /* @__PURE__ */ BigInt("1")), s2 = Number(V2 + /* @__PURE__ */ BigInt("1000000000")));
    }
    return new Timestamp(i2, s2);
  }
  constructor(e2, i2) {
    if (this.seconds = e2, this.nanoseconds = i2, i2 < 0) throw new k(Te, "Timestamp nanoseconds out of range: " + i2);
    if (i2 >= 1e9) throw new k(Te, "Timestamp nanoseconds out of range: " + i2);
    if (e2 < Je) throw new k(Te, "Timestamp seconds out of range: " + e2);
    if (e2 >= 253402300800) throw new k(Te, "Timestamp seconds out of range: " + e2);
  }
  toDate() {
    return new Date(this.toMillis());
  }
  toMillis() {
    return 1e3 * this.seconds + this.nanoseconds / Ye;
  }
  toInstant() {
    if ("undefined" == typeof Temporal || !Temporal.Instant) throw new k(Re, "The Temporal object is not available in the current environment.");
    const e2 = /* @__PURE__ */ BigInt("1000000000") * BigInt(this.seconds) + BigInt(this.nanoseconds);
    return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e2);
  }
  _compareTo(e2) {
    return this.seconds === e2.seconds ? __PRIVATE_primitiveComparator(this.nanoseconds, e2.nanoseconds) : __PRIVATE_primitiveComparator(this.seconds, e2.seconds);
  }
  isEqual(e2) {
    return e2.seconds === this.seconds && e2.nanoseconds === this.nanoseconds;
  }
  toString() {
    return "Timestamp(seconds=" + this.seconds + ", nanoseconds=" + this.nanoseconds + ")";
  }
  toJSON() {
    return { type: Timestamp._jsonSchemaVersion, seconds: this.seconds, nanoseconds: this.nanoseconds };
  }
  static fromJSON(e2) {
    if (__PRIVATE_validateJSON(e2, Timestamp._jsonSchema)) return new Timestamp(e2.seconds, e2.nanoseconds);
  }
  valueOf() {
    const e2 = this.seconds - Je;
    return String(e2).padStart(12, "0") + "." + String(this.nanoseconds).padStart(9, "0");
  }
}
function __PRIVATE_isServerTimestamp(e2) {
  var _a, _b;
  const i2 = (_b = (((_a = e2 == null ? void 0 : e2.mapValue) == null ? void 0 : _a.fields) || {}).__type__) == null ? void 0 : _b.stringValue;
  return "server_timestamp" === i2;
}
function __PRIVATE_getPreviousValue(e2) {
  const i2 = e2.mapValue.fields.__previous_value__;
  return __PRIVATE_isServerTimestamp(i2) ? __PRIVATE_getPreviousValue(i2) : i2;
}
function __PRIVATE_getLocalWriteTime(e2) {
  const i2 = __PRIVATE_normalizeTimestamp(e2.mapValue.fields.__local_write_time__.timestampValue);
  return new Timestamp(i2.seconds, i2.nanos);
}
Timestamp._jsonSchemaVersion = "firestore/timestamp/1.0", Timestamp._jsonSchema = { type: property("string", Timestamp._jsonSchemaVersion), seconds: property("number"), nanoseconds: property("number") };
const Xe = "__type__", Ze = "__vector__", rt = "value", nt = "server_timestamp", at = "__min__", ot = "__max__", ut = "__regex__", lt = "pattern", ct = "options", _t = "__oid__", ht = "__int__", dt = "__decimal128__", ft = "__request_timestamp__", mt = "seconds", pt = "increment", gt = "__binary__", Tt = {};
var yt, Et;
(Et = yt || (yt = {})).xt = "regexValue", Et.Dt = "bsonObjectIdValue", Et.Nt = "int32Value", Et.St = "decimal128Value", Et.Ct = "bsonTimestampValue", Et.Bt = "bsonBinaryValue", Et.Qt = "minKeyValue", Et.Ot = "maxKeyValue", Et.Mt = "maxValue", Et.qt = "vectorValue", Et.Lt = "serverTimestampValue", Et.Ut = "regularMapValue";
const Vt = { [Ze]: yt.qt, [ot]: yt.Mt, [nt]: yt.Lt }, It = { [ut]: yt.xt, [_t]: yt.Dt, [ht]: yt.Nt, [dt]: yt.St, [ft]: yt.Ct, [gt]: yt.Bt, [at]: yt.Qt, [ot]: yt.Ot };
function __PRIVATE_typeOrder(e2) {
  if ("nullValue" in e2) return 0;
  if ("booleanValue" in e2) return 2;
  if ("integerValue" in e2 || "doubleValue" in e2) return 3;
  if ("timestampValue" in e2) return 4;
  if ("stringValue" in e2) return 7;
  if ("bytesValue" in e2) return 8;
  if ("referenceValue" in e2) return 9;
  if ("geoPointValue" in e2) return 11;
  if ("arrayValue" in e2) return 13;
  if (!("mapValue" in e2)) return z(28295, { value: e2 });
  {
    const i2 = (function __PRIVATE_detectMapRepresentation(e3) {
      var _a, _b, _c;
      if (!((_a = e3.mapValue) == null ? void 0 : _a.fields)) return yt.Ut;
      const i3 = e3.mapValue.fields, s2 = (_b = i3[Xe]) == null ? void 0 : _b.stringValue;
      if (s2 && Vt[s2]) return Vt[s2];
      if (1 === __PRIVATE_objectSize(i3)) {
        const e4 = Object.keys(i3);
        return (_c = It[e4[0]]) != null ? _c : yt.Ut;
      }
      return yt.Ut;
    })(e2);
    switch (i2) {
      case yt.Lt:
        return 6;
      case yt.Mt:
        return 9007199254740991;
      case yt.qt:
        return 14;
      case yt.xt:
        return 12;
      case yt.Dt:
        return 10;
      case yt.Nt:
      case yt.St:
        return 3;
      case yt.Ct:
        return 5;
      case yt.Bt:
        return 8;
      case yt.Qt:
        return 1;
      case yt.Ot:
        return 16;
      default:
        return 15;
    }
  }
}
function __PRIVATE_valueEquals(e2, i2, s2) {
  if (e2 === i2) return true;
  const V2 = __PRIVATE_typeOrder(e2);
  if (V2 !== __PRIVATE_typeOrder(i2)) return false;
  switch (V2) {
    case 0:
    case 9007199254740991:
    case 16:
    case 1:
      return true;
    case 2:
      return e2.booleanValue === i2.booleanValue;
    case 6:
      return __PRIVATE_getLocalWriteTime(e2).isEqual(__PRIVATE_getLocalWriteTime(i2));
    case 4:
      return (function __PRIVATE_timestampEquals(e3, i3) {
        if ("string" == typeof e3.timestampValue && "string" == typeof i3.timestampValue && e3.timestampValue.length === i3.timestampValue.length) return e3.timestampValue === i3.timestampValue;
        const s3 = __PRIVATE_normalizeTimestamp(e3.timestampValue), V3 = __PRIVATE_normalizeTimestamp(i3.timestampValue);
        return s3.seconds === V3.seconds && s3.nanos === V3.nanos;
      })(e2, i2);
    case 7:
      return e2.stringValue === i2.stringValue;
    case 8:
      return (function __PRIVATE_blobEquals(e3, i3) {
        return 0 === __PRIVATE_compareBlobsAndSubtype(e3, i3);
      })(e2, i2);
    case 9:
      return e2.referenceValue === i2.referenceValue;
    case 11:
      return (function __PRIVATE_geoPointEquals(e3, i3) {
        return __PRIVATE_normalizeNumber(e3.geoPointValue.latitude) === __PRIVATE_normalizeNumber(i3.geoPointValue.latitude) && __PRIVATE_normalizeNumber(e3.geoPointValue.longitude) === __PRIVATE_normalizeNumber(i3.geoPointValue.longitude);
      })(e2, i2);
    case 3:
      return (function __PRIVATE_numberEquals(e3, i3, s3) {
        if (__PRIVATE_isDecimal128Value(e3) && __PRIVATE_isDecimal128Value(i3)) return 0 === __PRIVATE_compareQuadruples(e3, i3);
        if ("integerValue" in e3 && "integerValue" in i3 || __PRIVATE_isInt32Value(e3) && __PRIVATE_isInt32Value(i3)) return __PRIVATE_extractNumber(e3) === __PRIVATE_extractNumber(i3);
        let V3, R2;
        return "doubleValue" in e3 && "doubleValue" in i3 && (V3 = __PRIVATE_normalizeNumber(e3.doubleValue), R2 = __PRIVATE_normalizeNumber(i3.doubleValue), V3 === R2 ? __PRIVATE_isNegativeZero(V3) === __PRIVATE_isNegativeZero(R2) : !(void 0 !== s3 && !s3.kt) && isNaN(V3) && isNaN(R2));
      })(e2, i2, s2);
    case 13:
      return __PRIVATE_arrayEquals(e2.arrayValue.values || [], i2.arrayValue.values || [], (e3, i3) => __PRIVATE_valueEquals(e3, i3, s2));
    case 14:
    case 15:
      return (function __PRIVATE_objectEquals(e3, i3, s3) {
        const V3 = e3.mapValue.fields || {}, R2 = i3.mapValue.fields || {};
        if (__PRIVATE_objectSize(V3) !== __PRIVATE_objectSize(R2)) return false;
        for (const e4 in V3) if (V3.hasOwnProperty(e4) && (void 0 === R2[e4] || !__PRIVATE_valueEquals(V3[e4], R2[e4], s3))) return false;
        return true;
      })(e2, i2, s2);
    case 5:
      return 0 === __PRIVATE_compareBsonTimestamps(e2, i2);
    case 12:
      return 0 === __PRIVATE_compareRegex(e2, i2);
    case 10:
      return 0 === __PRIVATE_compareBsonObjectIds(e2, i2);
    default:
      return z(52216, { left: e2 });
  }
}
function __PRIVATE_arrayValueContains(e2, i2) {
  return void 0 !== (e2.values || []).find((e3) => __PRIVATE_valueEquals(e3, i2));
}
function __PRIVATE_valueCompare(e2, i2) {
  if (e2 === i2) return 0;
  const s2 = __PRIVATE_typeOrder(e2), V2 = __PRIVATE_typeOrder(i2);
  if (s2 !== V2) return __PRIVATE_primitiveComparator(s2, V2);
  switch (s2) {
    case 0:
    case 1:
    case 16:
    case 9007199254740991:
      return 0;
    case 2:
      return __PRIVATE_primitiveComparator(e2.booleanValue, i2.booleanValue);
    case 3:
      return __PRIVATE_compareNumbers(e2, i2);
    case 4:
      return __PRIVATE_compareTimestamps(e2.timestampValue, i2.timestampValue);
    case 6:
      return __PRIVATE_compareTimestamps(__PRIVATE_getLocalWriteTime(e2), __PRIVATE_getLocalWriteTime(i2));
    case 7:
      return __PRIVATE_compareUtf8Strings(e2.stringValue, i2.stringValue);
    case 8:
      return __PRIVATE_compareBlobsAndSubtype(e2, i2);
    case 9:
      return (function __PRIVATE_compareReferences(e3, i3) {
        const s3 = e3.split("/"), V3 = i3.split("/");
        for (let e4 = 0; e4 < s3.length && e4 < V3.length; e4++) {
          const i4 = __PRIVATE_primitiveComparator(s3[e4], V3[e4]);
          if (0 !== i4) return i4;
        }
        return __PRIVATE_primitiveComparator(s3.length, V3.length);
      })(e2.referenceValue, i2.referenceValue);
    case 11:
      return (function __PRIVATE_compareGeoPoints(e3, i3) {
        const s3 = __PRIVATE_primitiveComparator(__PRIVATE_normalizeNumber(e3.latitude), __PRIVATE_normalizeNumber(i3.latitude));
        return 0 !== s3 ? s3 : __PRIVATE_primitiveComparator(__PRIVATE_normalizeNumber(e3.longitude), __PRIVATE_normalizeNumber(i3.longitude));
      })(e2.geoPointValue, i2.geoPointValue);
    case 13:
      return __PRIVATE_compareArrays(e2.arrayValue, i2.arrayValue);
    case 14:
      return (function __PRIVATE_compareVectors(e3, i3) {
        var _a, _b, _c, _d;
        const s3 = e3.fields || {}, V3 = i3.fields || {}, R2 = (_a = s3[rt]) == null ? void 0 : _a.arrayValue, M2 = (_b = V3[rt]) == null ? void 0 : _b.arrayValue, Q2 = __PRIVATE_primitiveComparator(((_c = R2 == null ? void 0 : R2.values) == null ? void 0 : _c.length) || 0, ((_d = M2 == null ? void 0 : M2.values) == null ? void 0 : _d.length) || 0);
        return 0 !== Q2 ? Q2 : __PRIVATE_compareArrays(R2, M2);
      })(e2.mapValue, i2.mapValue);
    case 15:
      return (function __PRIVATE_compareMaps(e3, i3) {
        if (e3 === Tt && i3 === Tt) return 0;
        if (e3 === Tt) return 1;
        if (i3 === Tt) return -1;
        const s3 = e3.fields || {}, V3 = Object.keys(s3), R2 = i3.fields || {}, M2 = Object.keys(R2);
        V3.sort(), M2.sort();
        for (let e4 = 0; e4 < V3.length && e4 < M2.length; ++e4) {
          const i4 = __PRIVATE_compareUtf8Strings(V3[e4], M2[e4]);
          if (0 !== i4) return i4;
          const Q2 = __PRIVATE_valueCompare(s3[V3[e4]], R2[M2[e4]]);
          if (0 !== Q2) return Q2;
        }
        return __PRIVATE_primitiveComparator(V3.length, M2.length);
      })(e2.mapValue, i2.mapValue);
    case 5:
      return __PRIVATE_compareBsonTimestamps(e2, i2);
    case 12:
      return __PRIVATE_compareRegex(e2, i2);
    case 10:
      return __PRIVATE_compareBsonObjectIds(e2, i2);
    default:
      throw z(23264, { jt: s2 });
  }
}
function __PRIVATE_extractNumber(e2) {
  let i2;
  return i2 = __PRIVATE_isInt32Value(e2) ? e2.mapValue.fields[ht].integerValue : e2.integerValue || e2.doubleValue, __PRIVATE_normalizeNumber(i2);
}
function __PRIVATE_getDecimal128StringValue(e2) {
  return e2.mapValue.fields[dt].stringValue;
}
function __PRIVATE_compareNumbers(e2, i2) {
  if (__PRIVATE_isDecimal128Value(e2) || __PRIVATE_isDecimal128Value(i2)) return __PRIVATE_compareQuadruples(e2, i2);
  const s2 = __PRIVATE_extractNumber(e2), V2 = __PRIVATE_extractNumber(i2);
  return isNaN(s2) ? isNaN(V2) ? 0 : -1 : isNaN(V2) ? 1 : __PRIVATE_primitiveComparator(s2, V2);
}
function __PRIVATE_compareQuadruples(e2, i2) {
  const s2 = __PRIVATE_convertNumberToQuadruple(e2), V2 = __PRIVATE_convertNumberToQuadruple(i2);
  return s2.Pt() && V2.Pt() ? 0 : s2.isNaN() ? V2.isNaN() ? 0 : -1 : V2.isNaN() ? 1 : s2.compareTo(V2);
}
function __PRIVATE_convertNumberToQuadruple(e2) {
  return __PRIVATE_isDecimal128Value(e2) ? __PRIVATE_Quadruple.fromString(__PRIVATE_getDecimal128StringValue(e2)) : __PRIVATE_Quadruple.fromNumber(__PRIVATE_extractNumber(e2));
}
function __PRIVATE_compareTimestamps(e2, i2) {
  if ("string" == typeof e2 && "string" == typeof i2 && e2.length === i2.length) return __PRIVATE_primitiveComparator(e2, i2);
  const s2 = __PRIVATE_normalizeTimestamp(e2), V2 = __PRIVATE_normalizeTimestamp(i2), R2 = __PRIVATE_primitiveComparator(s2.seconds, V2.seconds);
  return 0 !== R2 ? R2 : __PRIVATE_primitiveComparator(s2.nanos, V2.nanos);
}
function __PRIVATE_compareArrays(e2, i2) {
  const s2 = e2.values || [], V2 = i2.values || [];
  for (let e3 = 0; e3 < s2.length && e3 < V2.length; ++e3) {
    const i3 = __PRIVATE_valueCompare(s2[e3], V2[e3]);
    if (void 0 !== i3 && 0 !== i3) return i3;
  }
  return __PRIVATE_primitiveComparator(s2.length, V2.length);
}
function __PRIVATE_compareBsonTimestamps(e2, i2) {
  var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k, _l;
  const s2 = (_c = (_b = (_a = e2.mapValue.fields) == null ? void 0 : _a[ft].mapValue) == null ? void 0 : _b.fields) == null ? void 0 : _c[mt], V2 = (_f = (_e2 = (_d = i2.mapValue.fields) == null ? void 0 : _d[ft].mapValue) == null ? void 0 : _e2.fields) == null ? void 0 : _f[mt], R2 = (_i = (_h = (_g = e2.mapValue.fields) == null ? void 0 : _g[ft].mapValue) == null ? void 0 : _h.fields) == null ? void 0 : _i[pt], M2 = (_l = (_k = (_j = i2.mapValue.fields) == null ? void 0 : _j[ft].mapValue) == null ? void 0 : _k.fields) == null ? void 0 : _l[pt], Q2 = __PRIVATE_compareNumbers(s2, V2);
  return 0 !== Q2 ? Q2 : __PRIVATE_compareNumbers(R2, M2);
}
function __PRIVATE_getBytesAndSubtype(e2) {
  var _a;
  if ("bytesValue" in e2) return { subtype: 0, bytes: __PRIVATE_normalizeByteString(e2.bytesValue) };
  const i2 = (_a = e2.mapValue) == null ? void 0 : _a.fields, s2 = i2 == null ? void 0 : i2[gt], V2 = s2 == null ? void 0 : s2.bytesValue;
  if (!V2) throw new Error("Received incorrect value for BsonBinaryData");
  const R2 = __PRIVATE_normalizeByteString(V2).toUint8Array();
  if (0 === R2.length) throw new Error("Received empty bytesValue for BsonBinaryData");
  const M2 = R2[0], Q2 = R2.slice(1);
  return { subtype: M2, bytes: ByteString.fromUint8Array(Q2) };
}
function __PRIVATE_compareBlobsAndSubtype(e2, i2) {
  const s2 = __PRIVATE_getBytesAndSubtype(e2), V2 = __PRIVATE_getBytesAndSubtype(i2);
  return s2.subtype !== V2.subtype ? s2.subtype < V2.subtype ? -1 : 1 : s2.bytes.compareTo(V2.bytes);
}
function __PRIVATE_compareRegex(e2, i2) {
  var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t2;
  const s2 = e2.mapValue.fields, V2 = (_e2 = (_d = (_c = (_b = (_a = s2 == null ? void 0 : s2[ut]) == null ? void 0 : _a.mapValue) == null ? void 0 : _b.fields) == null ? void 0 : _c[lt]) == null ? void 0 : _d.stringValue) != null ? _e2 : "", R2 = (_j = (_i = (_h = (_g = (_f = s2 == null ? void 0 : s2[ut]) == null ? void 0 : _f.mapValue) == null ? void 0 : _g.fields) == null ? void 0 : _h[ct]) == null ? void 0 : _i.stringValue) != null ? _j : "", M2 = i2.mapValue.fields, Q2 = (_o = (_n = (_m = (_l = (_k = M2 == null ? void 0 : M2[ut]) == null ? void 0 : _k.mapValue) == null ? void 0 : _l.fields) == null ? void 0 : _m[lt]) == null ? void 0 : _n.stringValue) != null ? _o : "", L2 = (_t2 = (_s = (_r = (_q = (_p = M2 == null ? void 0 : M2[ut]) == null ? void 0 : _p.mapValue) == null ? void 0 : _q.fields) == null ? void 0 : _r[ct]) == null ? void 0 : _s.stringValue) != null ? _t2 : "", U2 = __PRIVATE_compareUtf8Strings(V2, Q2);
  return 0 !== U2 ? U2 : __PRIVATE_primitiveComparator(R2, L2);
}
function __PRIVATE_compareBsonObjectIds(e2, i2) {
  var _a, _b, _c, _d, _e2, _f;
  return __PRIVATE_compareUtf8Strings((_c = (_b = (_a = e2.mapValue.fields) == null ? void 0 : _a[_t]) == null ? void 0 : _b.stringValue) != null ? _c : "", (_f = (_e2 = (_d = i2.mapValue.fields) == null ? void 0 : _d[_t]) == null ? void 0 : _e2.stringValue) != null ? _f : "");
}
function __PRIVATE_refValue(e2, i2) {
  return { referenceValue: `projects/${e2.projectId}/databases/${e2.database}/documents/${i2.path.canonicalString()}` };
}
function __PRIVATE_isDecimal128Value(e2) {
  var _a;
  if (!((_a = e2.mapValue) == null ? void 0 : _a.fields)) return false;
  const i2 = e2.mapValue.fields;
  return 1 === __PRIVATE_objectSize(i2) && i2[dt] && !!i2[dt].stringValue;
}
function __PRIVATE_isInt32Value(e2) {
  var _a, _b;
  if (!((_a = e2.mapValue) == null ? void 0 : _a.fields)) return false;
  const i2 = e2.mapValue.fields;
  return 1 === __PRIVATE_objectSize(i2) && void 0 !== ((_b = i2[ht]) == null ? void 0 : _b.integerValue);
}
function isArray(e2) {
  return !!e2 && "arrayValue" in e2;
}
function __PRIVATE_isNullValue(e2) {
  return !!e2 && "nullValue" in e2;
}
function __PRIVATE_isNanValue(e2) {
  return !(!(function __PRIVATE_isDoubleValue(e3) {
    return !!e3 && "doubleValue" in e3;
  })(e2) || !isNaN(Number(e2.doubleValue))) || !(!__PRIVATE_isDecimal128Value(e2) || "NaN" !== __PRIVATE_getDecimal128StringValue(e2));
}
function __PRIVATE_isMapValue(e2) {
  return !!e2 && "mapValue" in e2;
}
function __PRIVATE_deepClone(e2) {
  if (e2.geoPointValue) return { geoPointValue: { ...e2.geoPointValue } };
  if (e2.timestampValue && "object" == typeof e2.timestampValue) return { timestampValue: { ...e2.timestampValue } };
  if (e2.mapValue) {
    const i2 = { mapValue: { fields: {} } };
    return forEach(e2.mapValue.fields, (e3, s2) => i2.mapValue.fields[e3] = __PRIVATE_deepClone(s2)), i2;
  }
  if (e2.arrayValue) {
    const i2 = { arrayValue: { values: [] } };
    for (let s2 = 0; s2 < (e2.arrayValue.values || []).length; ++s2) i2.arrayValue.values[s2] = __PRIVATE_deepClone(e2.arrayValue.values[s2]);
    return i2;
  }
  return { ...e2 };
}
new Set(Object.values(It));
class Bound {
  constructor(e2, i2) {
    this.position = e2, this.inclusive = i2;
  }
}
function __PRIVATE_boundEquals(e2, i2) {
  if (null === e2) return null === i2;
  if (null === i2) return false;
  if (e2.inclusive !== i2.inclusive || e2.position.length !== i2.position.length) return false;
  for (let s2 = 0; s2 < e2.position.length; s2++) if (!__PRIVATE_valueEquals(e2.position[s2], i2.position[s2])) return false;
  return true;
}
class Filter {
}
class oe extends Filter {
  constructor(e2, i2, s2) {
    super(), this.field = e2, this.op = i2, this.value = s2;
  }
  static create(e2, i2, s2) {
    return e2.isKeyField() ? "in" === i2 || "not-in" === i2 ? this.createKeyFieldInFilter(e2, i2, s2) : new __PRIVATE_KeyFieldFilter(e2, i2, s2) : "array-contains" === i2 ? new __PRIVATE_ArrayContainsFilter(e2, s2) : "in" === i2 ? new __PRIVATE_InFilter(e2, s2) : "not-in" === i2 ? new __PRIVATE_NotInFilter(e2, s2) : "array-contains-any" === i2 ? new __PRIVATE_ArrayContainsAnyFilter(e2, s2) : new oe(e2, i2, s2);
  }
  static createKeyFieldInFilter(e2, i2, s2) {
    return "in" === i2 ? new __PRIVATE_KeyFieldInFilter(e2, s2) : new __PRIVATE_KeyFieldNotInFilter(e2, s2);
  }
  matches(e2) {
    const i2 = e2.data.field(this.field);
    return "!=" === this.op ? null !== i2 && void 0 === i2.nullValue && this.matchesComparison(__PRIVATE_valueCompare(i2, this.value)) : null !== i2 && __PRIVATE_typeOrder(this.value) === __PRIVATE_typeOrder(i2) && this.matchesComparison(__PRIVATE_valueCompare(i2, this.value));
  }
  matchesComparison(e2) {
    switch (this.op) {
      case "<":
        return e2 < 0;
      case "<=":
        return e2 <= 0;
      case "==":
        return 0 === e2;
      case "!=":
        return 0 !== e2;
      case ">":
        return e2 > 0;
      case ">=":
        return e2 >= 0;
      default:
        return z(47266, { operator: this.op });
    }
  }
  isInequality() {
    return ["<", "<=", ">", ">=", "!=", "not-in"].indexOf(this.op) >= 0;
  }
  getFlattenedFilters() {
    return [this];
  }
  getFilters() {
    return [this];
  }
}
class ae extends Filter {
  constructor(e2, i2) {
    super(), this.filters = e2, this.op = i2, this.Kt = null;
  }
  static create(e2, i2) {
    return new ae(e2, i2);
  }
  matches(e2) {
    return (function __PRIVATE_compositeFilterIsConjunction(e3) {
      return "and" === e3.op;
    })(this) ? void 0 === this.filters.find((i2) => !i2.matches(e2)) : void 0 !== this.filters.find((i2) => i2.matches(e2));
  }
  getFlattenedFilters() {
    return null !== this.Kt || (this.Kt = this.filters.reduce((e2, i2) => e2.concat(i2.getFlattenedFilters()), [])), this.Kt;
  }
  getFilters() {
    return Object.assign([], this.filters);
  }
}
function __PRIVATE_filterEquals(e2, i2) {
  return e2 instanceof oe ? (function __PRIVATE_fieldFilterEquals(e3, i3) {
    return i3 instanceof oe && e3.op === i3.op && e3.field.isEqual(i3.field) && __PRIVATE_valueEquals(e3.value, i3.value);
  })(e2, i2) : e2 instanceof ae ? (function __PRIVATE_compositeFilterEquals(e3, i3) {
    return i3 instanceof ae && e3.op === i3.op && e3.filters.length === i3.filters.length && e3.filters.reduce((e4, s2, V2) => e4 && __PRIVATE_filterEquals(s2, i3.filters[V2]), true);
  })(e2, i2) : void z(19439);
}
class __PRIVATE_KeyFieldFilter extends oe {
  constructor(e2, i2, s2) {
    super(e2, i2, s2), this.key = S.fromName(s2.referenceValue);
  }
  matches(e2) {
    const i2 = S.comparator(e2.key, this.key);
    return this.matchesComparison(i2);
  }
}
class __PRIVATE_KeyFieldInFilter extends oe {
  constructor(e2, i2) {
    super(e2, "in", i2), this.keys = __PRIVATE_extractDocumentKeysFromArrayValue("in", i2);
  }
  matches(e2) {
    return this.keys.some((i2) => i2.isEqual(e2.key));
  }
}
class __PRIVATE_KeyFieldNotInFilter extends oe {
  constructor(e2, i2) {
    super(e2, "not-in", i2), this.keys = __PRIVATE_extractDocumentKeysFromArrayValue("not-in", i2);
  }
  matches(e2) {
    return !this.keys.some((i2) => i2.isEqual(e2.key));
  }
}
function __PRIVATE_extractDocumentKeysFromArrayValue(e2, i2) {
  var _a;
  return (((_a = i2.arrayValue) == null ? void 0 : _a.values) || []).map((e3) => S.fromName(e3.referenceValue));
}
class __PRIVATE_ArrayContainsFilter extends oe {
  constructor(e2, i2) {
    super(e2, "array-contains", i2);
  }
  matches(e2) {
    const i2 = e2.data.field(this.field);
    return isArray(i2) && __PRIVATE_arrayValueContains(i2.arrayValue, this.value);
  }
}
class __PRIVATE_InFilter extends oe {
  constructor(e2, i2) {
    super(e2, "in", i2);
  }
  matches(e2) {
    const i2 = e2.data.field(this.field);
    return null !== i2 && __PRIVATE_arrayValueContains(this.value.arrayValue, i2);
  }
}
class __PRIVATE_NotInFilter extends oe {
  constructor(e2, i2) {
    super(e2, "not-in", i2);
  }
  matches(e2) {
    if (__PRIVATE_arrayValueContains(this.value.arrayValue, { nullValue: "NULL_VALUE" })) return false;
    const i2 = e2.data.field(this.field);
    return null !== i2 && void 0 === i2.nullValue && !__PRIVATE_arrayValueContains(this.value.arrayValue, i2);
  }
}
class __PRIVATE_ArrayContainsAnyFilter extends oe {
  constructor(e2, i2) {
    super(e2, "array-contains-any", i2);
  }
  matches(e2) {
    const i2 = e2.data.field(this.field);
    return !(!isArray(i2) || !i2.arrayValue.values) && i2.arrayValue.values.some((e3) => __PRIVATE_arrayValueContains(this.value.arrayValue, e3));
  }
}
class OrderBy {
  constructor(e2, i2 = "asc") {
    this.field = e2, this.dir = i2;
  }
}
function __PRIVATE_orderByEquals(e2, i2) {
  return e2.dir === i2.dir && e2.field.isEqual(i2.field);
}
class j {
  static fromTimestamp(e2) {
    return new j(e2);
  }
  static min() {
    return new j(new Timestamp(0, 0));
  }
  static max() {
    return new j(new Timestamp(253402300799, 999999999));
  }
  constructor(e2) {
    this.timestamp = e2;
  }
  compareTo(e2) {
    return this.timestamp._compareTo(e2.timestamp);
  }
  isEqual(e2) {
    return this.timestamp.isEqual(e2.timestamp);
  }
  toMicroseconds() {
    return 1e6 * this.timestamp.seconds + this.timestamp.nanoseconds / 1e3;
  }
  toString() {
    return "SnapshotVersion(" + this.timestamp.toString() + ")";
  }
  toTimestamp() {
    return this.timestamp;
  }
}
class SortedMap {
  constructor(e2, i2) {
    this.comparator = e2, this.root = i2 || LLRBNode.EMPTY;
  }
  insert(e2, i2) {
    return new SortedMap(this.comparator, this.root.insert(e2, i2, this.comparator).copy(null, null, LLRBNode.BLACK, null, null));
  }
  remove(e2) {
    return new SortedMap(this.comparator, this.root.remove(e2, this.comparator).copy(null, null, LLRBNode.BLACK, null, null));
  }
  get(e2) {
    let i2 = this.root;
    for (; !i2.isEmpty(); ) {
      const s2 = this.comparator(e2, i2.key);
      if (0 === s2) return i2.value;
      s2 < 0 ? i2 = i2.left : s2 > 0 && (i2 = i2.right);
    }
    return null;
  }
  indexOf(e2) {
    let i2 = 0, s2 = this.root;
    for (; !s2.isEmpty(); ) {
      const V2 = this.comparator(e2, s2.key);
      if (0 === V2) return i2 + s2.left.size;
      V2 < 0 ? s2 = s2.left : (i2 += s2.left.size + 1, s2 = s2.right);
    }
    return -1;
  }
  isEmpty() {
    return this.root.isEmpty();
  }
  get size() {
    return this.root.size;
  }
  minKey() {
    return this.root.minKey();
  }
  maxKey() {
    return this.root.maxKey();
  }
  inorderTraversal(e2) {
    return this.root.inorderTraversal(e2);
  }
  forEach(e2) {
    this.inorderTraversal((i2, s2) => (e2(i2, s2), false));
  }
  toString() {
    const e2 = [];
    return this.inorderTraversal((i2, s2) => (e2.push(`${i2}:${s2}`), false)), `{${e2.join(", ")}}`;
  }
  reverseTraversal(e2) {
    return this.root.reverseTraversal(e2);
  }
  getIterator() {
    return new SortedMapIterator(this.root, null, this.comparator, false);
  }
  getIteratorFrom(e2) {
    return new SortedMapIterator(this.root, e2, this.comparator, false);
  }
  getReverseIterator() {
    return new SortedMapIterator(this.root, null, this.comparator, true);
  }
  getReverseIteratorFrom(e2) {
    return new SortedMapIterator(this.root, e2, this.comparator, true);
  }
}
class SortedMapIterator {
  constructor(e2, i2, s2, V2) {
    this.isReverse = V2, this.nodeStack = [];
    let R2 = 1;
    for (; !e2.isEmpty(); ) if (R2 = i2 ? s2(e2.key, i2) : 1, i2 && V2 && (R2 *= -1), R2 < 0) e2 = this.isReverse ? e2.left : e2.right;
    else {
      if (0 === R2) {
        this.nodeStack.push(e2);
        break;
      }
      this.nodeStack.push(e2), e2 = this.isReverse ? e2.right : e2.left;
    }
  }
  getNext() {
    let e2 = this.nodeStack.pop();
    const i2 = { key: e2.key, value: e2.value };
    if (this.isReverse) for (e2 = e2.left; !e2.isEmpty(); ) this.nodeStack.push(e2), e2 = e2.right;
    else for (e2 = e2.right; !e2.isEmpty(); ) this.nodeStack.push(e2), e2 = e2.left;
    return i2;
  }
  hasNext() {
    return this.nodeStack.length > 0;
  }
  peek() {
    if (0 === this.nodeStack.length) return null;
    const e2 = this.nodeStack[this.nodeStack.length - 1];
    return { key: e2.key, value: e2.value };
  }
}
class LLRBNode {
  constructor(e2, i2, s2, V2, R2) {
    this.key = e2, this.value = i2, this.color = null != s2 ? s2 : LLRBNode.RED, this.left = null != V2 ? V2 : LLRBNode.EMPTY, this.right = null != R2 ? R2 : LLRBNode.EMPTY, this.size = this.left.size + 1 + this.right.size;
  }
  copy(e2, i2, s2, V2, R2) {
    return new LLRBNode(null != e2 ? e2 : this.key, null != i2 ? i2 : this.value, null != s2 ? s2 : this.color, null != V2 ? V2 : this.left, null != R2 ? R2 : this.right);
  }
  isEmpty() {
    return false;
  }
  inorderTraversal(e2) {
    return this.left.inorderTraversal(e2) || e2(this.key, this.value) || this.right.inorderTraversal(e2);
  }
  reverseTraversal(e2) {
    return this.right.reverseTraversal(e2) || e2(this.key, this.value) || this.left.reverseTraversal(e2);
  }
  min() {
    return this.left.isEmpty() ? this : this.left.min();
  }
  minKey() {
    return this.min().key;
  }
  maxKey() {
    return this.right.isEmpty() ? this.key : this.right.maxKey();
  }
  insert(e2, i2, s2) {
    let V2 = this;
    const R2 = s2(e2, V2.key);
    return V2 = R2 < 0 ? V2.copy(null, null, null, V2.left.insert(e2, i2, s2), null) : 0 === R2 ? V2.copy(null, i2, null, null, null) : V2.copy(null, null, null, null, V2.right.insert(e2, i2, s2)), V2.fixUp();
  }
  removeMin() {
    if (this.left.isEmpty()) return LLRBNode.EMPTY;
    let e2 = this;
    return e2.left.isRed() || e2.left.left.isRed() || (e2 = e2.moveRedLeft()), e2 = e2.copy(null, null, null, e2.left.removeMin(), null), e2.fixUp();
  }
  remove(e2, i2) {
    let s2, V2 = this;
    if (i2(e2, V2.key) < 0) V2.left.isEmpty() || V2.left.isRed() || V2.left.left.isRed() || (V2 = V2.moveRedLeft()), V2 = V2.copy(null, null, null, V2.left.remove(e2, i2), null);
    else {
      if (V2.left.isRed() && (V2 = V2.rotateRight()), V2.right.isEmpty() || V2.right.isRed() || V2.right.left.isRed() || (V2 = V2.moveRedRight()), 0 === i2(e2, V2.key)) {
        if (V2.right.isEmpty()) return LLRBNode.EMPTY;
        s2 = V2.right.min(), V2 = V2.copy(s2.key, s2.value, null, null, V2.right.removeMin());
      }
      V2 = V2.copy(null, null, null, null, V2.right.remove(e2, i2));
    }
    return V2.fixUp();
  }
  isRed() {
    return this.color;
  }
  fixUp() {
    let e2 = this;
    return e2.right.isRed() && !e2.left.isRed() && (e2 = e2.rotateLeft()), e2.left.isRed() && e2.left.left.isRed() && (e2 = e2.rotateRight()), e2.left.isRed() && e2.right.isRed() && (e2 = e2.colorFlip()), e2;
  }
  moveRedLeft() {
    let e2 = this.colorFlip();
    return e2.right.left.isRed() && (e2 = e2.copy(null, null, null, null, e2.right.rotateRight()), e2 = e2.rotateLeft(), e2 = e2.colorFlip()), e2;
  }
  moveRedRight() {
    let e2 = this.colorFlip();
    return e2.left.left.isRed() && (e2 = e2.rotateRight(), e2 = e2.colorFlip()), e2;
  }
  rotateLeft() {
    const e2 = this.copy(null, null, LLRBNode.RED, null, this.right.left);
    return this.right.copy(null, null, this.color, e2, null);
  }
  rotateRight() {
    const e2 = this.copy(null, null, LLRBNode.RED, this.left.right, null);
    return this.left.copy(null, null, this.color, null, e2);
  }
  colorFlip() {
    const e2 = this.left.copy(null, null, !this.left.color, null, null), i2 = this.right.copy(null, null, !this.right.color, null, null);
    return this.copy(null, null, !this.color, e2, i2);
  }
  checkMaxDepth() {
    const e2 = this.check();
    return Math.pow(2, e2) <= this.size + 1;
  }
  check() {
    if (this.isRed() && this.left.isRed()) throw z(43730, { key: this.key, value: this.value });
    if (this.right.isRed()) throw z(14113, { key: this.key, value: this.value });
    const e2 = this.left.check();
    if (e2 !== this.right.check()) throw z(27949);
    return e2 + (this.isRed() ? 0 : 1);
  }
}
LLRBNode.EMPTY = null, LLRBNode.RED = true, LLRBNode.BLACK = false, LLRBNode.EMPTY = new class LLRBEmptyNode {
  constructor() {
    this.size = 0;
  }
  get key() {
    throw z(57766);
  }
  get value() {
    throw z(16141);
  }
  get color() {
    throw z(16727);
  }
  get left() {
    throw z(29726);
  }
  get right() {
    throw z(36894);
  }
  copy(e2, i2, s2, V2, R2) {
    return this;
  }
  insert(e2, i2, s2) {
    return new LLRBNode(e2, i2);
  }
  remove(e2, i2) {
    return this;
  }
  isEmpty() {
    return true;
  }
  inorderTraversal(e2) {
    return false;
  }
  reverseTraversal(e2) {
    return false;
  }
  minKey() {
    return null;
  }
  maxKey() {
    return null;
  }
  isRed() {
    return false;
  }
  checkMaxDepth() {
    return true;
  }
  check() {
    return 0;
  }
}();
class SortedSet {
  constructor(e2) {
    this.comparator = e2, this.data = new SortedMap(this.comparator);
  }
  has(e2) {
    return null !== this.data.get(e2);
  }
  first() {
    return this.data.minKey();
  }
  last() {
    return this.data.maxKey();
  }
  get size() {
    return this.data.size;
  }
  indexOf(e2) {
    return this.data.indexOf(e2);
  }
  forEach(e2) {
    this.data.inorderTraversal((i2, s2) => (e2(i2), false));
  }
  forEachInRange(e2, i2) {
    const s2 = this.data.getIteratorFrom(e2[0]);
    for (; s2.hasNext(); ) {
      const V2 = s2.getNext();
      if (this.comparator(V2.key, e2[1]) >= 0) return;
      i2(V2.key);
    }
  }
  forEachWhile(e2, i2) {
    let s2;
    for (s2 = void 0 !== i2 ? this.data.getIteratorFrom(i2) : this.data.getIterator(); s2.hasNext(); ) if (!e2(s2.getNext().key)) return;
  }
  firstAfterOrEqual(e2) {
    const i2 = this.data.getIteratorFrom(e2);
    return i2.hasNext() ? i2.getNext().key : null;
  }
  getIterator() {
    return new SortedSetIterator(this.data.getIterator());
  }
  getIteratorFrom(e2) {
    return new SortedSetIterator(this.data.getIteratorFrom(e2));
  }
  add(e2) {
    return this.copy(this.data.remove(e2).insert(e2, true));
  }
  delete(e2) {
    return this.has(e2) ? this.copy(this.data.remove(e2)) : this;
  }
  isEmpty() {
    return this.data.isEmpty();
  }
  unionWith(e2) {
    let i2 = this;
    return i2.size < e2.size && (i2 = e2, e2 = this), e2.forEach((e3) => {
      i2 = i2.add(e3);
    }), i2;
  }
  isEqual(e2) {
    if (!(e2 instanceof SortedSet)) return false;
    if (this.size !== e2.size) return false;
    const i2 = this.data.getIterator(), s2 = e2.data.getIterator();
    for (; i2.hasNext(); ) {
      const e3 = i2.getNext().key, V2 = s2.getNext().key;
      if (0 !== this.comparator(e3, V2)) return false;
    }
    return true;
  }
  toArray() {
    const e2 = [];
    return this.forEach((i2) => {
      e2.push(i2);
    }), e2;
  }
  toString() {
    const e2 = [];
    return this.forEach((i2) => e2.push(i2)), "SortedSet(" + e2.toString() + ")";
  }
  copy(e2) {
    const i2 = new SortedSet(this.comparator);
    return i2.data = e2, i2;
  }
}
class SortedSetIterator {
  constructor(e2) {
    this.iter = e2;
  }
  getNext() {
    return this.iter.getNext().key;
  }
  hasNext() {
    return this.iter.hasNext();
  }
}
class FieldMask {
  constructor(e2) {
    this.fields = e2, e2.sort(Oe.comparator);
  }
  static empty() {
    return new FieldMask([]);
  }
  unionWith(e2) {
    let i2 = new SortedSet(Oe.comparator);
    for (const e3 of this.fields) i2 = i2.add(e3);
    for (const s2 of e2) i2 = i2.add(s2);
    return new FieldMask(i2.toArray());
  }
  covers(e2) {
    for (const i2 of this.fields) if (i2.isPrefixOf(e2)) return true;
    return false;
  }
  isEqual(e2) {
    return __PRIVATE_arrayEquals(this.fields, e2.fields, (e3, i2) => e3.isEqual(i2));
  }
}
class u {
  constructor(e2) {
    this.value = e2;
  }
  static empty() {
    return new u({ mapValue: {} });
  }
  field(e2) {
    if (e2.isEmpty()) return this.value;
    {
      let i2 = this.value;
      for (let s2 = 0; s2 < e2.length - 1; ++s2) if (i2 = (i2.mapValue.fields || {})[e2.get(s2)], !__PRIVATE_isMapValue(i2)) return null;
      return i2 = (i2.mapValue.fields || {})[e2.lastSegment()], i2 || null;
    }
  }
  set(e2, i2) {
    this.getFieldsMap(e2.popLast())[e2.lastSegment()] = __PRIVATE_deepClone(i2);
  }
  setAll(e2) {
    let i2 = Oe.emptyPath(), s2 = {}, V2 = [];
    e2.forEach((e3, R3) => {
      if (!i2.isImmediateParentOf(R3)) {
        const e4 = this.getFieldsMap(i2);
        this.applyChanges(e4, s2, V2), s2 = {}, V2 = [], i2 = R3.popLast();
      }
      e3 ? s2[R3.lastSegment()] = __PRIVATE_deepClone(e3) : V2.push(R3.lastSegment());
    });
    const R2 = this.getFieldsMap(i2);
    this.applyChanges(R2, s2, V2);
  }
  delete(e2) {
    const i2 = this.field(e2.popLast());
    __PRIVATE_isMapValue(i2) && i2.mapValue.fields && delete i2.mapValue.fields[e2.lastSegment()];
  }
  isEqual(e2) {
    return __PRIVATE_valueEquals(this.value, e2.value);
  }
  getFieldsMap(e2) {
    let i2 = this.value;
    i2.mapValue.fields || (i2.mapValue = { fields: {} });
    for (let s2 = 0; s2 < e2.length; ++s2) {
      let V2 = i2.mapValue.fields[e2.get(s2)];
      __PRIVATE_isMapValue(V2) && V2.mapValue.fields || (V2 = { mapValue: { fields: {} } }, i2.mapValue.fields[e2.get(s2)] = V2), i2 = V2;
    }
    return i2.mapValue.fields;
  }
  applyChanges(e2, i2, s2) {
    forEach(i2, (i3, s3) => e2[i3] = s3);
    for (const i3 of s2) delete e2[i3];
  }
  clone() {
    return new u(__PRIVATE_deepClone(this.value));
  }
}
class MutableDocument {
  constructor(e2, i2, s2, V2, R2, M2, Q2) {
    this.key = e2, this.documentType = i2, this.version = s2, this.readTime = V2, this.createTime = R2, this.data = M2, this.documentState = Q2;
  }
  static newInvalidDocument(e2) {
    return new MutableDocument(e2, 0, j.min(), j.min(), j.min(), u.empty(), 0);
  }
  static newFoundDocument(e2, i2, s2, V2) {
    return new MutableDocument(e2, 1, i2, j.min(), s2, V2, 0);
  }
  static newNoDocument(e2, i2) {
    return new MutableDocument(e2, 2, i2, j.min(), j.min(), u.empty(), 0);
  }
  static newUnknownDocument(e2, i2) {
    return new MutableDocument(e2, 3, i2, j.min(), j.min(), u.empty(), 2);
  }
  convertToFoundDocument(e2, i2) {
    return !this.createTime.isEqual(j.min()) || 2 !== this.documentType && 0 !== this.documentType || (this.createTime = e2), this.version = e2, this.documentType = 1, this.data = i2, this.documentState = 0, this;
  }
  convertToNoDocument(e2) {
    return this.version = e2, this.documentType = 2, this.data = u.empty(), this.documentState = 0, this;
  }
  convertToUnknownDocument(e2) {
    return this.version = e2, this.documentType = 3, this.data = u.empty(), this.documentState = 2, this;
  }
  setHasCommittedMutations() {
    return this.documentState = 2, this;
  }
  setHasLocalMutations() {
    return this.documentState = 1, this.version = j.min(), this;
  }
  setReadTime(e2) {
    return this.readTime = e2, this;
  }
  get hasLocalMutations() {
    return 1 === this.documentState;
  }
  get hasCommittedMutations() {
    return 2 === this.documentState;
  }
  get hasPendingWrites() {
    return this.hasLocalMutations || this.hasCommittedMutations;
  }
  isValidDocument() {
    return 0 !== this.documentType;
  }
  isFoundDocument() {
    return 1 === this.documentType;
  }
  isNoDocument() {
    return 2 === this.documentType;
  }
  isUnknownDocument() {
    return 3 === this.documentType;
  }
  isEqual(e2) {
    return e2 instanceof MutableDocument && this.key.isEqual(e2.key) && this.version.isEqual(e2.version) && this.documentType === e2.documentType && this.documentState === e2.documentState && this.data.isEqual(e2.data);
  }
  mutableCopy() {
    return new MutableDocument(this.key, this.documentType, this.version, this.readTime, this.createTime, this.data.clone(), this.documentState);
  }
  toString() {
    return `Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`;
  }
}
class __PRIVATE_TargetImpl {
  constructor(e2, i2 = null, s2 = [], V2 = [], R2 = null, M2 = null, Q2 = null) {
    this.path = e2, this.collectionGroup = i2, this.orderBy = s2, this.filters = V2, this.limit = R2, this.startAt = M2, this.endAt = Q2, this.zt = null;
  }
}
function __PRIVATE_newTarget(e2, i2 = null, s2 = [], V2 = [], R2 = null, M2 = null, Q2 = null) {
  return new __PRIVATE_TargetImpl(e2, i2, s2, V2, R2, M2, Q2);
}
class __PRIVATE_QueryImpl {
  constructor(e2, i2 = null, s2 = [], V2 = [], R2 = null, M2 = "F", Q2 = null, L2 = null) {
    this.path = e2, this.collectionGroup = i2, this.explicitOrderBy = s2, this.filters = V2, this.limit = R2, this.limitType = M2, this.startAt = Q2, this.endAt = L2, this.Wt = null, this.Gt = null, this.Jt = null, this.startAt, this.endAt;
  }
}
function ne(e2) {
  return null !== e2.collectionGroup;
}
function ie(e2) {
  const i2 = __PRIVATE_debugCast(e2);
  if (null === i2.Wt) {
    i2.Wt = [];
    const e3 = /* @__PURE__ */ new Set();
    for (const s3 of i2.explicitOrderBy) i2.Wt.push(s3), e3.add(s3.field.canonicalString());
    const s2 = i2.explicitOrderBy.length > 0 ? i2.explicitOrderBy[i2.explicitOrderBy.length - 1].dir : "asc", V2 = (function __PRIVATE_getInequalityFilterFields(e4) {
      let i3 = new SortedSet(Oe.comparator);
      return e4.filters.forEach((e5) => {
        e5.getFlattenedFilters().forEach((e6) => {
          e6.isInequality() && (i3 = i3.add(e6.field));
        });
      }), i3;
    })(i2);
    V2.forEach((V3) => {
      e3.has(V3.canonicalString()) || V3.isKeyField() || i2.Wt.push(new OrderBy(V3, s2));
    }), e3.has(Oe.keyField().canonicalString()) || i2.Wt.push(new OrderBy(Oe.keyField(), s2));
  }
  return i2.Wt;
}
function __PRIVATE_queryToTarget(e2) {
  const i2 = __PRIVATE_debugCast(e2);
  return i2.Gt || (i2.Gt = __PRIVATE__queryToTarget(i2, ie(e2))), i2.Gt;
}
function __PRIVATE__queryToTarget(e2, i2) {
  if ("F" === e2.limitType) return __PRIVATE_newTarget(e2.path, e2.collectionGroup, i2, e2.filters, e2.limit, e2.startAt, e2.endAt);
  {
    i2 = i2.map((e3) => {
      const i3 = "desc" === e3.dir ? "asc" : "desc";
      return new OrderBy(e3.field, i3);
    });
    const s2 = e2.endAt ? new Bound(e2.endAt.position, e2.endAt.inclusive) : null, V2 = e2.startAt ? new Bound(e2.startAt.position, e2.startAt.inclusive) : null;
    return __PRIVATE_newTarget(e2.path, e2.collectionGroup, i2, e2.filters, e2.limit, s2, V2);
  }
}
function __PRIVATE_queryWithAddedFilter(e2, i2) {
  const s2 = e2.filters.concat([i2]);
  return new __PRIVATE_QueryImpl(e2.path, e2.collectionGroup, e2.explicitOrderBy.slice(), s2, e2.limit, e2.limitType, e2.startAt, e2.endAt);
}
function __PRIVATE_toDouble(e2, i2) {
  if (e2.useProto3Json) {
    if (isNaN(i2)) return { doubleValue: "NaN" };
    if (i2 === 1 / 0) return { doubleValue: "Infinity" };
    if (i2 === -1 / 0) return { doubleValue: "-Infinity" };
  }
  return { doubleValue: __PRIVATE_isNegativeZero(i2) ? "-0" : i2 };
}
function __PRIVATE_toInteger(e2) {
  return { integerValue: "" + e2 };
}
function N(e2, i2, s2) {
  return (function isSafeInteger(e3) {
    return "number" == typeof e3 && Number.isInteger(e3) && !__PRIVATE_isNegativeZero(e3) && e3 <= Number.MAX_SAFE_INTEGER && e3 >= Number.MIN_SAFE_INTEGER;
  })(i2) ? __PRIVATE_toInteger(i2) : __PRIVATE_toDouble(e2, i2);
}
class TransformOperation {
  constructor() {
    this._ = void 0;
  }
}
class __PRIVATE_ServerTimestampTransform extends TransformOperation {
}
class __PRIVATE_ArrayUnionTransformOperation extends TransformOperation {
  constructor(e2) {
    super(), this.elements = e2;
  }
}
class __PRIVATE_ArrayRemoveTransformOperation extends TransformOperation {
  constructor(e2) {
    super(), this.elements = e2;
  }
}
class __PRIVATE_NumericTransformOperation extends TransformOperation {
  constructor(e2, i2) {
    super(), this.serializer = e2, this.Ht = i2;
  }
}
class __PRIVATE_NumericIncrementTransformOperation extends __PRIVATE_NumericTransformOperation {
}
class __PRIVATE_NumericMinimumTransformOperation extends __PRIVATE_NumericTransformOperation {
}
class __PRIVATE_NumericMaximumTransformOperation extends __PRIVATE_NumericTransformOperation {
}
class FieldTransform {
  constructor(e2, i2) {
    this.field = e2, this.transform = i2;
  }
}
class P {
  constructor(e2, i2) {
    this.updateTime = e2, this.exists = i2;
  }
  static none() {
    return new P();
  }
  static exists(e2) {
    return new P(void 0, e2);
  }
  static updateTime(e2) {
    return new P(e2);
  }
  get isNone() {
    return void 0 === this.updateTime && void 0 === this.exists;
  }
  isEqual(e2) {
    return this.exists === e2.exists && (this.updateTime ? !!e2.updateTime && this.updateTime.isEqual(e2.updateTime) : !e2.updateTime);
  }
}
class Mutation {
}
class __PRIVATE_SetMutation extends Mutation {
  constructor(e2, i2, s2, V2 = []) {
    super(), this.key = e2, this.value = i2, this.precondition = s2, this.fieldTransforms = V2, this.type = 0;
  }
  getFieldMask() {
    return null;
  }
}
class __PRIVATE_PatchMutation extends Mutation {
  constructor(e2, i2, s2, V2, R2 = []) {
    super(), this.key = e2, this.data = i2, this.fieldMask = s2, this.precondition = V2, this.fieldTransforms = R2, this.type = 1;
  }
  getFieldMask() {
    return this.fieldMask;
  }
}
class F extends Mutation {
  constructor(e2, i2) {
    super(), this.key = e2, this.precondition = i2, this.type = 2, this.fieldTransforms = [];
  }
  getFieldMask() {
    return null;
  }
}
class q extends Mutation {
  constructor(e2, i2) {
    super(), this.key = e2, this.precondition = i2, this.type = 3, this.fieldTransforms = [];
  }
  getFieldMask() {
    return null;
  }
}
const At = { asc: "ASCENDING", desc: "DESCENDING" }, Pt = { "<": "LESS_THAN", "<=": "LESS_THAN_OR_EQUAL", ">": "GREATER_THAN", ">=": "GREATER_THAN_OR_EQUAL", "==": "EQUAL", "!=": "NOT_EQUAL", "array-contains": "ARRAY_CONTAINS", in: "IN", "not-in": "NOT_IN", "array-contains-any": "ARRAY_CONTAINS_ANY" }, Rt = { and: "AND", or: "OR" };
class JsonProtoSerializer {
  constructor(e2, i2) {
    this.databaseId = e2, this.useProto3Json = i2;
  }
}
function toTimestamp(e2, i2) {
  return e2.useProto3Json ? `${new Date(1e3 * i2.seconds).toISOString().replace(/\.\d*/, "").replace("Z", "")}.${("000000000" + i2.nanoseconds).slice(-9)}Z` : { seconds: "" + i2.seconds, nanos: i2.nanoseconds };
}
function __PRIVATE_toBytes(e2, i2) {
  return e2.useProto3Json ? i2.toBase64() : i2.toUint8Array();
}
function __PRIVATE_toVersion(e2, i2) {
  return toTimestamp(e2, i2.toTimestamp());
}
function __PRIVATE_fromVersion(e2) {
  return $(!!e2, 49232), j.fromTimestamp((function fromTimestamp(e3) {
    const i2 = __PRIVATE_normalizeTimestamp(e3);
    return new Timestamp(i2.seconds, i2.nanos);
  })(e2));
}
function __PRIVATE_toResourceName(e2, i2) {
  return __PRIVATE_toResourcePath(e2, i2).canonicalString();
}
function __PRIVATE_toResourcePath(e2, i2) {
  const s2 = (function __PRIVATE_fullyQualifiedPrefixPath(e3) {
    return new ResourcePath(["projects", e3.projectId, "databases", e3.database]);
  })(e2).child("documents");
  return void 0 === i2 ? s2 : s2.child(i2);
}
function __PRIVATE_toName(e2, i2) {
  return __PRIVATE_toResourceName(e2.databaseId, i2.path);
}
function fromName(e2, i2) {
  const s2 = (function __PRIVATE_fromResourceName(e3) {
    const i3 = ResourcePath.fromString(e3);
    return $(__PRIVATE_isValidResourceName(i3), 10190, { key: i3.toString() }), i3;
  })(i2);
  if (s2.get(1) !== e2.databaseId.projectId) throw new k(Te, "Tried to deserialize key from different project: " + s2.get(1) + " vs " + e2.databaseId.projectId);
  if (s2.get(3) !== e2.databaseId.database) throw new k(Te, "Tried to deserialize key from different database: " + s2.get(3) + " vs " + e2.databaseId.database);
  return new S((function __PRIVATE_extractLocalPathFromResourceName(e3) {
    return $(e3.length > 4 && "documents" === e3.get(4), 29091, { key: e3.toString() }), e3.popFirst(5);
  })(s2));
}
function __PRIVATE_toMutationDocument(e2, i2, s2) {
  return { name: __PRIVATE_toName(e2, i2), fields: s2.value.mapValue.fields };
}
function __PRIVATE_toQueryTarget(e2, i2) {
  const s2 = { structuredQuery: {} }, V2 = i2.path;
  let R2;
  null !== i2.collectionGroup ? (R2 = V2, s2.structuredQuery.from = [{ collectionId: i2.collectionGroup, allDescendants: true }]) : (R2 = V2.popLast(), s2.structuredQuery.from = [{ collectionId: V2.lastSegment() }]), s2.parent = (function __PRIVATE_toQueryPath(e3, i3) {
    return __PRIVATE_toResourceName(e3.databaseId, i3);
  })(e2, R2);
  const M2 = (function __PRIVATE_toFilters(e3) {
    if (0 !== e3.length) return __PRIVATE_toFilter(ae.create(e3, "and"));
  })(i2.filters);
  M2 && (s2.structuredQuery.where = M2);
  const Q2 = (function __PRIVATE_toOrder(e3) {
    if (0 !== e3.length) return e3.map((e4) => (function __PRIVATE_toPropertyOrder(e5) {
      return { field: __PRIVATE_toFieldPathReference(e5.field), direction: __PRIVATE_toDirection(e5.dir) };
    })(e4));
  })(i2.orderBy);
  Q2 && (s2.structuredQuery.orderBy = Q2);
  const L2 = (function __PRIVATE_toInt32Proto(e3, i3) {
    return e3.useProto3Json || tt(i3) ? i3 : { value: i3 };
  })(e2, i2.limit);
  return null !== L2 && (s2.structuredQuery.limit = L2), i2.startAt && (s2.structuredQuery.startAt = (function __PRIVATE_toStartAtCursor(e3) {
    return { before: e3.inclusive, values: e3.position };
  })(i2.startAt)), i2.endAt && (s2.structuredQuery.endAt = (function __PRIVATE_toEndAtCursor(e3) {
    return { before: !e3.inclusive, values: e3.position };
  })(i2.endAt)), { Xt: s2, parent: R2 };
}
function __PRIVATE_toDirection(e2) {
  return At[e2];
}
function __PRIVATE_toOperatorName(e2) {
  return Pt[e2];
}
function __PRIVATE_toCompositeOperatorName(e2) {
  return Rt[e2];
}
function __PRIVATE_toFieldPathReference(e2) {
  return { fieldPath: e2.canonicalString() };
}
function __PRIVATE_toFilter(e2) {
  return e2 instanceof oe ? (function __PRIVATE_toUnaryOrFieldFilter(e3) {
    if ("==" === e3.op) {
      if (__PRIVATE_isNanValue(e3.value)) return { unaryFilter: { field: __PRIVATE_toFieldPathReference(e3.field), op: "IS_NAN" } };
      if (__PRIVATE_isNullValue(e3.value)) return { unaryFilter: { field: __PRIVATE_toFieldPathReference(e3.field), op: "IS_NULL" } };
    } else if ("!=" === e3.op) {
      if (__PRIVATE_isNanValue(e3.value)) return { unaryFilter: { field: __PRIVATE_toFieldPathReference(e3.field), op: "IS_NOT_NAN" } };
      if (__PRIVATE_isNullValue(e3.value)) return { unaryFilter: { field: __PRIVATE_toFieldPathReference(e3.field), op: "IS_NOT_NULL" } };
    }
    return { fieldFilter: { field: __PRIVATE_toFieldPathReference(e3.field), op: __PRIVATE_toOperatorName(e3.op), value: e3.value } };
  })(e2) : e2 instanceof ae ? (function __PRIVATE_toCompositeFilter(e3) {
    const i2 = e3.getFilters().map((e4) => __PRIVATE_toFilter(e4));
    return 1 === i2.length ? i2[0] : { compositeFilter: { op: __PRIVATE_toCompositeOperatorName(e3.op), filters: i2 } };
  })(e2) : z(54877, { filter: e2 });
}
function __PRIVATE_toDocumentMask(e2) {
  const i2 = [];
  return e2.fields.forEach((e3) => i2.push(e3.canonicalString())), { fieldPaths: i2 };
}
function __PRIVATE_isValidResourceName(e2) {
  return e2.length >= 4 && "projects" === e2.get(0) && "databases" === e2.get(2);
}
function __PRIVATE_isProtoValueSerializable(e2) {
  return !!e2 && "function" == typeof e2._toProto && "ProtoValue" === e2._protoValueType;
}
function __PRIVATE_newSerializer(e2) {
  return new JsonProtoSerializer(e2, true);
}
class Datastore {
}
class __PRIVATE_DatastoreImpl extends Datastore {
  constructor(e2, i2, s2, V2) {
    super(), this.authCredentials = e2, this.appCheckCredentials = i2, this.connection = s2, this.serializer = V2, this.Zt = false;
  }
  er() {
    if (this.Zt) throw new k(Re, "The client has already been terminated.");
  }
  be(e2, i2, s2, V2) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([R2, M2]) => this.connection.be(e2, __PRIVATE_toResourcePath(i2, s2), V2, R2, M2)).catch((e3) => {
      throw "FirebaseError" === e3.name ? (e3.code === Ae && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), e3) : new k(ge, e3.toString());
    });
  }
  ve(e2, i2, s2, V2, R2) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([M2, Q2]) => this.connection.ve(e2, __PRIVATE_toResourcePath(i2, s2), V2, M2, Q2, R2)).catch((e3) => {
      throw "FirebaseError" === e3.name ? (e3.code === Ae && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), e3) : new k(ge, e3.toString());
    });
  }
  terminate() {
    this.Zt = true, this.connection.terminate();
  }
}
async function O(e2, i2) {
  const s2 = __PRIVATE_debugCast(e2), V2 = { writes: i2.map((e3) => (function toMutation(e4, i3) {
    let s3;
    if (i3 instanceof __PRIVATE_SetMutation) s3 = { update: __PRIVATE_toMutationDocument(e4, i3.key, i3.value) };
    else if (i3 instanceof F) s3 = { delete: __PRIVATE_toName(e4, i3.key) };
    else if (i3 instanceof __PRIVATE_PatchMutation) s3 = { update: __PRIVATE_toMutationDocument(e4, i3.key, i3.data), updateMask: __PRIVATE_toDocumentMask(i3.fieldMask) };
    else {
      if (!(i3 instanceof q)) return z(16599, { Yt: i3.type });
      s3 = { verify: __PRIVATE_toName(e4, i3.key) };
    }
    return i3.fieldTransforms.length > 0 && (s3.updateTransforms = i3.fieldTransforms.map((e5) => (function __PRIVATE_toFieldTransform(e6, i4) {
      const s4 = i4.transform;
      if (s4 instanceof __PRIVATE_ServerTimestampTransform) return { fieldPath: i4.field.canonicalString(), setToServerValue: "REQUEST_TIME" };
      if (s4 instanceof __PRIVATE_ArrayUnionTransformOperation) return { fieldPath: i4.field.canonicalString(), appendMissingElements: { values: s4.elements } };
      if (s4 instanceof __PRIVATE_ArrayRemoveTransformOperation) return { fieldPath: i4.field.canonicalString(), removeAllFromArray: { values: s4.elements } };
      if (s4 instanceof __PRIVATE_NumericIncrementTransformOperation) return { fieldPath: i4.field.canonicalString(), increment: s4.Ht };
      if (s4 instanceof __PRIVATE_NumericMinimumTransformOperation) return { fieldPath: i4.field.canonicalString(), minimum: s4.Ht };
      if (s4 instanceof __PRIVATE_NumericMaximumTransformOperation) return { fieldPath: i4.field.canonicalString(), maximum: s4.Ht };
      throw z(20930, { transform: i4.transform });
    })(0, e5))), i3.precondition.isNone || (s3.currentDocument = (function __PRIVATE_toPrecondition(e5, i4) {
      return void 0 !== i4.updateTime ? { updateTime: __PRIVATE_toVersion(e5, i4.updateTime) } : void 0 !== i4.exists ? { exists: i4.exists } : z(27497);
    })(e4, i3.precondition)), s3;
  })(s2.serializer, e3)) };
  await s2.be("Commit", s2.serializer.databaseId, ResourcePath.emptyPath(), V2);
}
async function C(e2, i2) {
  const s2 = __PRIVATE_debugCast(e2), V2 = { documents: i2.map((e3) => __PRIVATE_toName(s2.serializer, e3)) }, R2 = await s2.ve("BatchGetDocuments", s2.serializer.databaseId, ResourcePath.emptyPath(), V2, i2.length), M2 = /* @__PURE__ */ new Map();
  R2.forEach((e3) => {
    const i3 = (function __PRIVATE_fromBatchGetDocumentsResponse(e4, i4) {
      return "found" in i4 ? (function __PRIVATE_fromFound(e5, i5) {
        $(!!i5.found, 43571), i5.found.name, i5.found.updateTime;
        const s3 = fromName(e5, i5.found.name), V3 = __PRIVATE_fromVersion(i5.found.updateTime), R3 = i5.found.createTime ? __PRIVATE_fromVersion(i5.found.createTime) : j.min(), M3 = new u({ mapValue: { fields: i5.found.fields } });
        return MutableDocument.newFoundDocument(s3, V3, R3, M3);
      })(e4, i4) : "missing" in i4 ? (function __PRIVATE_fromMissing(e5, i5) {
        $(!!i5.missing, 3894), $(!!i5.readTime, 22933);
        const s3 = fromName(e5, i5.missing), V3 = __PRIVATE_fromVersion(i5.readTime);
        return MutableDocument.newNoDocument(s3, V3);
      })(e4, i4) : z(7234, { result: i4 });
    })(s2.serializer, e3);
    M2.set(i3.key.toString(), i3);
  });
  const Q2 = [];
  return i2.forEach((e3) => {
    const i3 = M2.get(e3.toString());
    $(!!i3, 55234, { key: e3 }), Q2.push(i3);
  }), Q2;
}
const bt = "ComponentProvider", wt = /* @__PURE__ */ new Map();
function d(e2) {
  if (e2._terminated) throw new k(Re, "The client has already been terminated.");
  if (!wt.has(e2)) {
    a(bt, "Initializing Datastore");
    const i2 = (function __PRIVATE_newConnection(e3) {
      return new __PRIVATE_FetchConnection(e3);
    })((function __PRIVATE_makeDatabaseInfo(e3, i3, s3, V3, R2) {
      return new DatabaseInfo(e3, i3, s3, R2.host, R2.ssl, R2.experimentalForceLongPolling, R2.experimentalAutoDetectLongPolling, __PRIVATE_cloneLongPollingOptions(R2.experimentalLongPollingOptions), R2.useFetchStreams, R2.isUsingEmulator, V3, R2._customHeaders, R2.grpcFlowControlWindow);
    })(e2._databaseId, e2.app.options.appId || "", e2._persistenceKey, e2.app.options.apiKey, e2._freezeSettings())), s2 = __PRIVATE_newSerializer(e2._databaseId), V2 = (function __PRIVATE_newDatastore(e3, i3, s3, V3) {
      return new __PRIVATE_DatastoreImpl(e3, i3, s3, V3);
    })(e2._authCredentials, e2._appCheckCredentials, i2, s2);
    wt.set(e2, V2);
  }
  return wt.get(e2);
}
const vt = "firestore.googleapis.com", St = true;
class FirestoreSettingsImpl {
  constructor(e2) {
    var _a, _b;
    if (void 0 === e2.host) {
      if (void 0 !== e2.ssl) throw new k(Te, "Can't provide ssl option if host option is not set");
      this.host = vt, this.ssl = St;
    } else this.host = e2.host, this.ssl = (_a = e2.ssl) != null ? _a : St;
    if (this.isUsingEmulator = void 0 !== e2.emulatorOptions, this.credentials = e2.credentials, this.ignoreUndefinedProperties = !!e2.ignoreUndefinedProperties, this.localCache = e2.localCache, e2._customHeaders && (this._customHeaders = { ...e2._customHeaders }), void 0 === e2.cacheSizeBytes) this.cacheSizeBytes = 41943040;
    else {
      if (-1 !== e2.cacheSizeBytes && e2.cacheSizeBytes < 1048576) throw new k(Te, "cacheSizeBytes must be at least 1048576");
      this.cacheSizeBytes = e2.cacheSizeBytes;
    }
    if ((function __PRIVATE_validateIsNotUsedTogether(e3, i2, s2, V2) {
      if (true === i2 && true === V2) throw new k(Te, `${e3} and ${s2} cannot be used together.`);
    })("experimentalForceLongPolling", e2.experimentalForceLongPolling, "experimentalAutoDetectLongPolling", e2.experimentalAutoDetectLongPolling), this.experimentalForceLongPolling = !!e2.experimentalForceLongPolling, this.experimentalForceLongPolling ? this.experimentalAutoDetectLongPolling = false : void 0 === e2.experimentalAutoDetectLongPolling ? this.experimentalAutoDetectLongPolling = true : this.experimentalAutoDetectLongPolling = !!e2.experimentalAutoDetectLongPolling, this.experimentalLongPollingOptions = __PRIVATE_cloneLongPollingOptions((_b = e2.experimentalLongPollingOptions) != null ? _b : {}), (function __PRIVATE_validateLongPollingOptions(e3) {
      if (void 0 !== e3.timeoutSeconds) {
        if (isNaN(e3.timeoutSeconds)) throw new k(Te, `invalid long polling timeout: ${e3.timeoutSeconds} (must not be NaN)`);
        if (e3.timeoutSeconds < 5) throw new k(Te, `invalid long polling timeout: ${e3.timeoutSeconds} (minimum allowed value is 5)`);
        if (e3.timeoutSeconds > 30) throw new k(Te, `invalid long polling timeout: ${e3.timeoutSeconds} (maximum allowed value is 30)`);
      }
    })(this.experimentalLongPollingOptions), this.useFetchStreams = !!e2.useFetchStreams, void 0 !== e2.grpcFlowControlWindow) {
      if ("number" != typeof e2.grpcFlowControlWindow || e2.grpcFlowControlWindow <= 0 || e2.grpcFlowControlWindow > 2147483647 || !Number.isInteger(e2.grpcFlowControlWindow)) throw new k(Te, "grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");
      this.grpcFlowControlWindow = e2.grpcFlowControlWindow;
    }
  }
  isEqual(e2) {
    return this.host === e2.host && this.ssl === e2.ssl && this.credentials === e2.credentials && this.cacheSizeBytes === e2.cacheSizeBytes && this.experimentalForceLongPolling === e2.experimentalForceLongPolling && this.experimentalAutoDetectLongPolling === e2.experimentalAutoDetectLongPolling && (function __PRIVATE_longPollingOptionsEqual(e3, i2) {
      return e3.timeoutSeconds === i2.timeoutSeconds;
    })(this.experimentalLongPollingOptions, e2.experimentalLongPollingOptions) && this.ignoreUndefinedProperties === e2.ignoreUndefinedProperties && this.useFetchStreams === e2.useFetchStreams && this.grpcFlowControlWindow === e2.grpcFlowControlWindow && (function __PRIVATE_customHeadersEqual(e3, i2) {
      if (e3 === i2) return true;
      if (!e3 || !i2) return false;
      const s2 = Object.keys(e3), V2 = Object.keys(i2);
      if (s2.length !== V2.length) return false;
      for (const V3 of s2) if (e3[V3] !== i2[V3]) return false;
      return true;
    })(this._customHeaders, e2._customHeaders);
  }
}
class n {
  constructor(e2, i2, s2, V2) {
    this._authCredentials = e2, this._appCheckCredentials = i2, this._databaseId = s2, this._app = V2, this.type = "firestore-lite", this._persistenceKey = "(lite)", this._settings = new FirestoreSettingsImpl({}), this._settingsFrozen = false, this._emulatorOptions = {}, this._terminateTask = "notTerminated";
  }
  get app() {
    if (!this._app) throw new k(Re, "Firestore was not initialized using the Firebase SDK. 'app' is not available");
    return this._app;
  }
  get _initialized() {
    return this._settingsFrozen;
  }
  get _terminated() {
    return "notTerminated" !== this._terminateTask;
  }
  _setSettings(e2) {
    if (this._settingsFrozen) throw new k(Re, "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");
    this._settings = new FirestoreSettingsImpl(e2), this._emulatorOptions = e2.emulatorOptions || {}, void 0 !== e2.credentials && (this._authCredentials = (function __PRIVATE_makeAuthCredentialsProvider(e3) {
      if (!e3) return new __PRIVATE_EmptyAuthCredentialsProvider();
      switch (e3.type) {
        case "firstParty":
          return new __PRIVATE_FirstPartyAuthCredentialsProvider(e3.sessionIndex || "0", e3.iamToken || null, e3.authTokenFactory || null);
        case "provider":
          return e3.client;
        default:
          throw new k(Te, "makeAuthCredentialsProvider failed due to invalid credential type");
      }
    })(e2.credentials));
  }
  _getSettings() {
    return this._settings;
  }
  _getEmulatorOptions() {
    return this._emulatorOptions;
  }
  _freezeSettings() {
    return this._settingsFrozen = true, this._settings;
  }
  _delete() {
    return "notTerminated" === this._terminateTask && (this._terminateTask = this._terminate()), this._terminateTask;
  }
  async _restart() {
    "notTerminated" === this._terminateTask ? await this._terminate() : this._terminateTask = "notTerminated";
  }
  toJSON() {
    return { app: this._app, databaseId: this._databaseId, settings: this._settings };
  }
  _terminate() {
    return (function __PRIVATE_removeComponents(e2) {
      const i2 = wt.get(e2);
      i2 && (a(bt, "Removing Datastore"), wt.delete(e2), i2.terminate());
    })(this), Promise.resolve();
  }
}
function initializeFirestore(e2, i2, s2) {
  s2 || (s2 = Fe);
  const V2 = _getProvider(e2, "firestore/lite");
  if (V2.isInitialized(s2)) throw new k(Re, "Firestore can only be initialized once per app.");
  return V2.initialize({ options: i2, instanceIdentifier: s2 });
}
function getFirestore(e2, s2) {
  const V2 = "object" == typeof e2 ? e2 : i(), R2 = "string" == typeof e2 ? e2 : s2 || "(default)", M2 = _getProvider(V2, "firestore/lite").getImmediate({ identifier: R2 });
  if (!M2._initialized) {
    const e3 = getDefaultEmulatorHostnameAndPort("firestore");
    e3 && connectFirestoreEmulator(M2, ...e3);
  }
  return M2;
}
function connectFirestoreEmulator(e2, i2, s2, V2 = {}) {
  var _a;
  e2 = f(e2, n);
  const R2 = isCloudWorkstation(i2), M2 = e2._getSettings(), Q2 = { ...M2, emulatorOptions: e2._getEmulatorOptions() }, L2 = `${i2}:${s2}`;
  R2 && (async function pingServer(e3) {
    return (await fetch(e3, { credentials: "include" })).ok;
  })(`https://${L2}`), M2.host !== vt && M2.host !== L2 && __PRIVATE_logWarn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");
  const U2 = { ...M2, host: L2, ssl: R2, emulatorOptions: V2 };
  if (!deepEqual(U2, Q2) && (e2._setSettings(U2), V2.mockUserToken)) {
    let i3, s3;
    if ("string" == typeof V2.mockUserToken) i3 = V2.mockUserToken, s3 = User.MOCK_USER;
    else {
      i3 = (function createMockUserToken(e3, i4) {
        if (e3.uid) throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');
        const s4 = i4 || "demo-project", V3 = e3.iat || 0, R4 = e3.sub || e3.user_id;
        if (!R4) throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");
        const M3 = { iss: `https://securetoken.google.com/${s4}`, aud: s4, iat: V3, exp: V3 + 3600, auth_time: V3, sub: R4, user_id: R4, firebase: { sign_in_provider: "custom", identities: {} }, ...e3 };
        return [base64urlEncodeWithoutPadding(JSON.stringify({ alg: "none", type: "JWT" })), base64urlEncodeWithoutPadding(JSON.stringify(M3)), ""].join(".");
      })(V2.mockUserToken, (_a = e2._app) == null ? void 0 : _a.options.projectId);
      const R3 = V2.mockUserToken.sub || V2.mockUserToken.user_id;
      if (!R3) throw new k(Te, "mockUserToken must contain 'sub' or 'user_id' field!");
      s3 = new User(R3);
    }
    e2._authCredentials = new __PRIVATE_EmulatorAuthCredentialsProvider(new __PRIVATE_OAuthToken(i3, s3));
  }
}
function terminate(e2) {
  return e2 = f(e2, n), s(e2.app, "firestore/lite"), e2._delete();
}
class Query {
  constructor(e2, i2, s2) {
    this.converter = i2, this._query = s2, this.type = "query", this.firestore = e2;
  }
  withConverter(e2) {
    return new Query(this.firestore, e2, this._query);
  }
}
class ue {
  constructor(e2, i2, s2) {
    this.converter = i2, this._key = s2, this.type = "document", this.firestore = e2;
  }
  get _path() {
    return this._key.path;
  }
  get id() {
    return this._key.path.lastSegment();
  }
  get path() {
    return this._key.path.canonicalString();
  }
  get parent() {
    return new _e(this.firestore, this.converter, this._key.path.popLast());
  }
  withConverter(e2) {
    return new ue(this.firestore, e2, this._key);
  }
  toJSON() {
    return { type: ue._jsonSchemaVersion, referencePath: this._key.toString() };
  }
  static fromJSON(e2, i2, s2) {
    if (__PRIVATE_validateJSON(i2, ue._jsonSchema)) return new ue(e2, s2 || null, new S(ResourcePath.fromString(i2.referencePath)));
  }
}
ue._jsonSchemaVersion = "firestore/documentReference/1.0", ue._jsonSchema = { type: property("string", ue._jsonSchemaVersion), referencePath: property("string") };
class _e extends Query {
  constructor(e2, i2, s2) {
    super(e2, i2, (function __PRIVATE_newQueryForPath(e3) {
      return new __PRIVATE_QueryImpl(e3);
    })(s2)), this._path = s2, this.type = "collection";
  }
  get id() {
    return this._query.path.lastSegment();
  }
  get path() {
    return this._query.path.canonicalString();
  }
  get parent() {
    const e2 = this._path.popLast();
    return e2.isEmpty() ? null : new ue(this.firestore, null, new S(e2));
  }
  withConverter(e2) {
    return new _e(this.firestore, e2, this._path);
  }
}
function collection(e2, i2, ...s2) {
  if (e2 = getModularInstance(e2), Y("collection", "path", i2), e2 instanceof n) {
    const V2 = ResourcePath.fromString(i2, ...s2);
    return __PRIVATE_validateCollectionPath(V2), new _e(e2, null, V2);
  }
  {
    if (!(e2 instanceof ue || e2 instanceof _e)) throw new k(Te, "Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");
    const V2 = e2._path.child(ResourcePath.fromString(i2, ...s2));
    return __PRIVATE_validateCollectionPath(V2), new _e(e2.firestore, null, V2);
  }
}
function collectionGroup(e2, i2) {
  if (e2 = f(e2, n), Y("collectionGroup", "collection id", i2), i2.indexOf("/") >= 0) throw new k(Te, `Invalid collection ID '${i2}' passed to function collectionGroup(). Collection IDs must not contain '/'.`);
  return new Query(e2, null, (function __PRIVATE_newQueryForCollectionGroup(e3) {
    return new __PRIVATE_QueryImpl(ResourcePath.emptyPath(), e3);
  })(i2));
}
function se(e2, i2, ...s2) {
  if (e2 = getModularInstance(e2), 1 === arguments.length && (i2 = __PRIVATE_AutoId.newId()), Y("doc", "path", i2), e2 instanceof n) {
    const V2 = ResourcePath.fromString(i2, ...s2);
    return __PRIVATE_validateDocumentPath(V2), new ue(e2, null, new S(V2));
  }
  {
    if (!(e2 instanceof ue || e2 instanceof _e)) throw new k(Te, "Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");
    const V2 = e2._path.child(ResourcePath.fromString(i2, ...s2));
    return __PRIVATE_validateDocumentPath(V2), new ue(e2.firestore, e2 instanceof _e ? e2.converter : null, new S(V2));
  }
}
function refEqual(e2, i2) {
  return e2 = getModularInstance(e2), i2 = getModularInstance(i2), (e2 instanceof ue || e2 instanceof _e) && (i2 instanceof ue || i2 instanceof _e) && e2.firestore === i2.firestore && e2.path === i2.path && e2.converter === i2.converter;
}
function l(e2, i2) {
  return e2 = getModularInstance(e2), i2 = getModularInstance(i2), e2 instanceof Query && i2 instanceof Query && e2.firestore === i2.firestore && (function __PRIVATE_queryEquals(e3, i3) {
    return (function __PRIVATE_targetEquals(e4, i4) {
      if (e4.limit !== i4.limit) return false;
      if (e4.orderBy.length !== i4.orderBy.length) return false;
      for (let s2 = 0; s2 < e4.orderBy.length; s2++) if (!__PRIVATE_orderByEquals(e4.orderBy[s2], i4.orderBy[s2])) return false;
      if (e4.filters.length !== i4.filters.length) return false;
      for (let s2 = 0; s2 < e4.filters.length; s2++) if (!__PRIVATE_filterEquals(e4.filters[s2], i4.filters[s2])) return false;
      return e4.collectionGroup === i4.collectionGroup && !!e4.path.isEqual(i4.path) && !!__PRIVATE_boundEquals(e4.startAt, i4.startAt) && __PRIVATE_boundEquals(e4.endAt, i4.endAt);
    })(__PRIVATE_queryToTarget(e3), __PRIVATE_queryToTarget(i3)) && e3.limitType === i3.limitType;
  })(e2._query, i2._query) && e2.converter === i2.converter;
}
class Bytes {
  constructor(e2, i2 = 0) {
    if (this.subtype = i2, !Number.isInteger(i2) || i2 < 0 || i2 > 255) throw new k(Te, "The subtype for Bytes must be a value in the inclusive [0, 255] range.");
    this._byteString = e2;
  }
  static fromBase64String(e2, i2 = 0) {
    try {
      return new Bytes(ByteString.fromBase64String(e2), i2);
    } catch (e3) {
      throw new k(Te, "Failed to construct data from Base64 string: " + e3);
    }
  }
  static fromUint8Array(e2, i2 = 0) {
    return new Bytes(ByteString.fromUint8Array(e2), i2);
  }
  toBase64() {
    return this._byteString.toBase64();
  }
  toUint8Array() {
    return this._byteString.toUint8Array();
  }
  get data() {
    return this.toUint8Array();
  }
  toString() {
    return "Bytes(base64: " + this.toBase64() + ", subtype: " + this.subtype + ")";
  }
  isEqual(e2) {
    return this.subtype === e2.subtype && this._byteString.isEqual(e2._byteString);
  }
  toJSON() {
    const e2 = { type: Bytes._jsonSchemaVersion, bytes: this.toBase64() };
    return 0 !== this.subtype && (e2.subtype = this.subtype), e2;
  }
  static fromJSON(e2) {
    var _a;
    if (__PRIVATE_validateJSON(e2, Bytes._jsonSchema)) {
      const i2 = (_a = e2.subtype) != null ? _a : 0;
      return Bytes.fromBase64String(e2.bytes, i2);
    }
  }
}
Bytes._jsonSchemaVersion = "firestore/bytes/1.0", Bytes._jsonSchema = { type: property("string", Bytes._jsonSchemaVersion), bytes: property("string"), subtype: { ...property("number"), optional: true } };
class D {
  constructor(...e2) {
    for (let i2 = 0; i2 < e2.length; ++i2) if (0 === e2[i2].length) throw new k(Te, "Invalid field name at argument $(i + 1). Field names must not be empty.");
    this._internalPath = new Oe(e2);
  }
  isEqual(e2) {
    return this._internalPath.isEqual(e2._internalPath);
  }
}
function documentId() {
  return new D(De);
}
class BsonObjectId {
  constructor(e2) {
    this.value = e2;
  }
  isEqual(e2) {
    return this.value === e2.value;
  }
}
class BsonTimestamp {
  constructor(e2, i2) {
    if (this.seconds = e2, this.increment = i2, !Number.isInteger(e2) || e2 < 0 || e2 > 4294967295) throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");
    if (!Number.isInteger(i2) || i2 < 0 || i2 > 4294967295) throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).");
  }
  isEqual(e2) {
    return this.seconds === e2.seconds && this.increment === e2.increment;
  }
}
class Decimal128Value {
  constructor(e2) {
    this.stringValue = e2, this.value = __PRIVATE_Quadruple.fromString(e2);
  }
  isEqual(e2) {
    return !(!this.value.Pt() || !e2.value.Pt()) || 0 === this.value.compareTo(e2.value);
  }
  toJSON() {
    return { rr: { stringValue: this.stringValue } };
  }
}
class FieldValue {
  constructor(e2) {
    this._methodName = e2;
  }
}
class GeoPoint {
  constructor(e2, i2) {
    if (!isFinite(e2) || e2 < -90 || e2 > 90) throw new k(Te, "Latitude must be a number between -90 and 90, but was: " + e2);
    if (!isFinite(i2) || i2 < -180 || i2 > 180) throw new k(Te, "Longitude must be a number between -180 and 180, but was: " + i2);
    this._lat = e2, this._long = i2;
  }
  get latitude() {
    return this._lat;
  }
  get longitude() {
    return this._long;
  }
  isEqual(e2) {
    return this._lat === e2._lat && this._long === e2._long;
  }
  _compareTo(e2) {
    return __PRIVATE_primitiveComparator(this._lat, e2._lat) || __PRIVATE_primitiveComparator(this._long, e2._long);
  }
  toJSON() {
    return { latitude: this._lat, longitude: this._long, type: GeoPoint._jsonSchemaVersion };
  }
  static fromJSON(e2) {
    if (__PRIVATE_validateJSON(e2, GeoPoint._jsonSchema)) return new GeoPoint(e2.latitude, e2.longitude);
  }
}
GeoPoint._jsonSchemaVersion = "firestore/geoPoint/1.0", GeoPoint._jsonSchema = { type: property("string", GeoPoint._jsonSchemaVersion), latitude: property("number"), longitude: property("number") };
class Int32Value {
  constructor(e2) {
    this.value = e2;
  }
  isEqual(e2) {
    return this.value === e2.value;
  }
}
class MaxKey {
  constructor() {
    this.type = "MaxKey";
  }
  static instance() {
    return MaxKey.MAX_KEY_VALUE_INSTANCE || (MaxKey.MAX_KEY_VALUE_INSTANCE = new MaxKey()), MaxKey.MAX_KEY_VALUE_INSTANCE;
  }
}
MaxKey.MAX_KEY_VALUE_INSTANCE = null;
class MinKey {
  constructor() {
    this.type = "MinKey";
  }
  static instance() {
    return MinKey.MIN_KEY_VALUE_INSTANCE || (MinKey.MIN_KEY_VALUE_INSTANCE = new MinKey()), MinKey.MIN_KEY_VALUE_INSTANCE;
  }
}
MinKey.MIN_KEY_VALUE_INSTANCE = null;
class RegexValue {
  constructor(e2, i2) {
    this.pattern = e2, this.options = i2;
  }
  isEqual(e2) {
    return this.pattern === e2.pattern && this.options === e2.options;
  }
}
class W {
  constructor(e2) {
    this._values = (e2 || []).map((e3) => e3);
  }
  toArray() {
    return this._values.map((e2) => e2);
  }
  isEqual(e2) {
    return (function __PRIVATE_isPrimitiveArrayEqual(e3, i2) {
      if (e3.length !== i2.length) return false;
      for (let s2 = 0; s2 < e3.length; ++s2) if (e3[s2] !== i2[s2]) return false;
      return true;
    })(this._values, e2._values);
  }
  toJSON() {
    return { type: W._jsonSchemaVersion, vectorValues: this._values };
  }
  static fromJSON(e2) {
    if (__PRIVATE_validateJSON(e2, W._jsonSchema)) {
      if (Array.isArray(e2.vectorValues) && e2.vectorValues.every((e3) => "number" == typeof e3)) return new W(e2.vectorValues);
      throw new k(Te, "Expected 'vectorValues' field to be a number array");
    }
  }
}
W._jsonSchemaVersion = "firestore/vectorValue/1.0", W._jsonSchema = { type: property("string", W._jsonSchemaVersion), vectorValues: property("object") };
const xt = /^__.*__$/;
class ParsedSetData {
  constructor(e2, i2, s2) {
    this.data = e2, this.fieldMask = i2, this.fieldTransforms = s2;
  }
  toMutation(e2, i2) {
    return null !== this.fieldMask ? new __PRIVATE_PatchMutation(e2, this.data, this.fieldMask, i2, this.fieldTransforms) : new __PRIVATE_SetMutation(e2, this.data, i2, this.fieldTransforms);
  }
}
class ParsedUpdateData {
  constructor(e2, i2, s2) {
    this.data = e2, this.fieldMask = i2, this.fieldTransforms = s2;
  }
  toMutation(e2, i2) {
    return new __PRIVATE_PatchMutation(e2, this.data, this.fieldMask, i2, this.fieldTransforms);
  }
}
function __PRIVATE_isWrite(e2) {
  switch (e2) {
    case 0:
    case 2:
    case 1:
      return true;
    case 3:
    case 4:
      return false;
    default:
      throw z(40011, { dataSource: e2 });
  }
}
class ParseContextImpl {
  constructor(e2, i2, s2, V2, R2, M2) {
    this.settings = e2, this.databaseId = i2, this.serializer = s2, this.ignoreUndefinedProperties = V2, void 0 === R2 && this.validatePath(), this.fieldTransforms = R2 || [], this.fieldMask = M2 || [];
  }
  get path() {
    return this.settings.path;
  }
  get dataSource() {
    return this.settings.dataSource;
  }
  contextWith(e2) {
    return new ParseContextImpl({ ...this.settings, ...e2 }, this.databaseId, this.serializer, this.ignoreUndefinedProperties, this.fieldTransforms, this.fieldMask);
  }
  childContextForField(e2) {
    var _a;
    const i2 = (_a = this.path) == null ? void 0 : _a.child(e2), s2 = this.contextWith({ path: i2, arrayElement: false });
    return s2.validatePathSegment(e2), s2;
  }
  childContextForFieldPath(e2) {
    var _a;
    const i2 = (_a = this.path) == null ? void 0 : _a.child(e2), s2 = this.contextWith({ path: i2, arrayElement: false });
    return s2.validatePath(), s2;
  }
  childContextForArray(e2) {
    return this.contextWith({ path: void 0, arrayElement: true });
  }
  createError(e2) {
    return createError(e2, this.settings.methodName, this.settings.hasConverter || false, this.path, this.settings.targetDoc);
  }
  contains(e2) {
    return void 0 !== this.fieldMask.find((i2) => e2.isPrefixOf(i2)) || void 0 !== this.fieldTransforms.find((i2) => e2.isPrefixOf(i2.field));
  }
  validatePath() {
    if (this.path) for (let e2 = 0; e2 < this.path.length; e2++) this.validatePathSegment(this.path.get(e2));
  }
  validatePathSegment(e2) {
    if (0 === e2.length) throw this.createError("Document fields must not be empty");
    if (__PRIVATE_isWrite(this.dataSource) && xt.test(e2)) throw this.createError('Document fields cannot begin and end with "__"');
  }
}
class UserDataReader {
  constructor(e2, i2, s2) {
    this.databaseId = e2, this.ignoreUndefinedProperties = i2, this.serializer = s2 || __PRIVATE_newSerializer(e2);
  }
  createContext(e2, i2, s2, V2 = false) {
    return new ParseContextImpl({ dataSource: e2, methodName: i2, targetDoc: s2, path: Oe.emptyPath(), arrayElement: false, hasConverter: V2 }, this.databaseId, this.serializer, this.ignoreUndefinedProperties);
  }
}
function p(e2) {
  const i2 = e2._freezeSettings(), s2 = __PRIVATE_newSerializer(e2._databaseId);
  return new UserDataReader(e2._databaseId, !!i2.ignoreUndefinedProperties, s2);
}
function y(e2, i2, s2, V2, R2, M2 = {}) {
  const Q2 = e2.createContext(M2.merge || M2.mergeFields ? 2 : 0, i2, s2, R2);
  __PRIVATE_validatePlainObject("Data must be an object, but it was:", Q2, V2);
  const L2 = __PRIVATE_parseObject(V2, Q2);
  let U2, K2;
  if (M2.merge) U2 = new FieldMask(Q2.fieldMask), K2 = Q2.fieldTransforms;
  else if (M2.mergeFields) {
    const e3 = [];
    for (const V3 of M2.mergeFields) {
      const R3 = _(i2, V3, s2);
      if (!Q2.contains(R3)) throw new k(Te, `Field '${R3}' is specified in your field mask but missing from your input data.`);
      __PRIVATE_fieldMaskContains(e3, R3) || e3.push(R3);
    }
    U2 = new FieldMask(e3), K2 = Q2.fieldTransforms.filter((e4) => U2.covers(e4.field));
  } else U2 = null, K2 = Q2.fieldTransforms;
  return new ParsedSetData(new u(L2), U2, K2);
}
class __PRIVATE_DeleteFieldValueImpl extends FieldValue {
  _toFieldTransform(e2) {
    if (2 !== e2.dataSource) throw 1 === e2.dataSource ? e2.createError(`${this._methodName}() can only appear at the top level of your update data`) : e2.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);
    return e2.fieldMask.push(e2.path), null;
  }
  isEqual(e2) {
    return e2 instanceof __PRIVATE_DeleteFieldValueImpl;
  }
}
function __PRIVATE_createSentinelChildContext(e2, i2, s2) {
  return new ParseContextImpl({ dataSource: 3, targetDoc: i2.settings.targetDoc, methodName: e2._methodName, arrayElement: s2 }, i2.databaseId, i2.serializer, i2.ignoreUndefinedProperties);
}
class __PRIVATE_ServerTimestampFieldValueImpl extends FieldValue {
  _toFieldTransform(e2) {
    return new FieldTransform(e2.path, new __PRIVATE_ServerTimestampTransform());
  }
  isEqual(e2) {
    return e2 instanceof __PRIVATE_ServerTimestampFieldValueImpl;
  }
}
class __PRIVATE_ArrayUnionFieldValueImpl extends FieldValue {
  constructor(e2, i2) {
    super(e2), this.nr = i2;
  }
  _toFieldTransform(e2) {
    const i2 = __PRIVATE_createSentinelChildContext(this, e2, true), s2 = this.nr.map((e3) => T(e3, i2)), V2 = new __PRIVATE_ArrayUnionTransformOperation(s2);
    return new FieldTransform(e2.path, V2);
  }
  isEqual(e2) {
    return e2 instanceof __PRIVATE_ArrayUnionFieldValueImpl && deepEqual(this.nr, e2.nr);
  }
}
class __PRIVATE_ArrayRemoveFieldValueImpl extends FieldValue {
  constructor(e2, i2) {
    super(e2), this.nr = i2;
  }
  _toFieldTransform(e2) {
    const i2 = __PRIVATE_createSentinelChildContext(this, e2, true), s2 = this.nr.map((e3) => T(e3, i2)), V2 = new __PRIVATE_ArrayRemoveTransformOperation(s2);
    return new FieldTransform(e2.path, V2);
  }
  isEqual(e2) {
    return e2 instanceof __PRIVATE_ArrayRemoveFieldValueImpl && deepEqual(this.nr, e2.nr);
  }
}
class __PRIVATE_NumericIncrementFieldValueImpl extends FieldValue {
  constructor(e2, i2) {
    super(e2), this.ir = i2;
  }
  _toFieldTransform(e2) {
    const i2 = new __PRIVATE_NumericIncrementTransformOperation(e2.serializer, N(e2.serializer, this.ir));
    return new FieldTransform(e2.path, i2);
  }
  isEqual(e2) {
    return e2 instanceof __PRIVATE_NumericIncrementFieldValueImpl && (this.ir === e2.ir || Number.isNaN(this.ir) && Number.isNaN(e2.ir));
  }
}
class __PRIVATE_NumericMinimumFieldValueImpl extends FieldValue {
  constructor(e2, i2) {
    super(e2), this.ir = i2;
  }
  _toFieldTransform(e2) {
    const i2 = new __PRIVATE_NumericMinimumTransformOperation(e2.serializer, N(e2.serializer, this.ir));
    return new FieldTransform(e2.path, i2);
  }
  isEqual(e2) {
    return e2 instanceof __PRIVATE_NumericMinimumFieldValueImpl && (this.ir === e2.ir || Number.isNaN(this.ir) && Number.isNaN(e2.ir));
  }
}
class __PRIVATE_NumericMaximumFieldValueImpl extends FieldValue {
  constructor(e2, i2) {
    super(e2), this.ir = i2;
  }
  _toFieldTransform(e2) {
    const i2 = new __PRIVATE_NumericMaximumTransformOperation(e2.serializer, N(e2.serializer, this.ir));
    return new FieldTransform(e2.path, i2);
  }
  isEqual(e2) {
    return e2 instanceof __PRIVATE_NumericMaximumFieldValueImpl && (this.ir === e2.ir || Number.isNaN(this.ir) && Number.isNaN(e2.ir));
  }
}
function v(e2, i2, s2, V2) {
  const R2 = e2.createContext(1, i2, s2);
  __PRIVATE_validatePlainObject("Data must be an object, but it was:", R2, V2);
  const M2 = [], Q2 = u.empty();
  forEach(V2, (e3, V3) => {
    const L3 = __PRIVATE_fieldPathFromDotSeparatedString(i2, e3, s2);
    V3 = getModularInstance(V3);
    const U2 = R2.childContextForFieldPath(L3);
    if (V3 instanceof __PRIVATE_DeleteFieldValueImpl) M2.push(L3);
    else {
      const e4 = T(V3, U2);
      null != e4 && (M2.push(L3), Q2.set(L3, e4));
    }
  });
  const L2 = new FieldMask(M2);
  return new ParsedUpdateData(Q2, L2, R2.fieldTransforms);
}
function b(e2, i2, s2, V2, R2, M2) {
  const Q2 = e2.createContext(1, i2, s2), L2 = [_(i2, V2, s2)], U2 = [R2];
  if (M2.length % 2 != 0) throw new k(Te, `Function ${i2}() needs to be called with an even number of arguments that alternate between field names and values.`);
  for (let e3 = 0; e3 < M2.length; e3 += 2) L2.push(_(i2, M2[e3])), U2.push(M2[e3 + 1]);
  const K2 = [], X2 = u.empty();
  for (let e3 = L2.length - 1; e3 >= 0; --e3) if (!__PRIVATE_fieldMaskContains(K2, L2[e3])) {
    const i3 = L2[e3];
    let s3 = U2[e3];
    s3 = getModularInstance(s3);
    const V3 = Q2.childContextForFieldPath(i3);
    if (s3 instanceof __PRIVATE_DeleteFieldValueImpl) K2.push(i3);
    else {
      const e4 = T(s3, V3);
      null != e4 && (K2.push(i3), X2.set(i3, e4));
    }
  }
  const Z2 = new FieldMask(K2);
  return new ParsedUpdateData(X2, Z2, Q2.fieldTransforms);
}
function __PRIVATE_parseQueryValue(e2, i2, s2, V2 = false) {
  return T(s2, e2.createContext(V2 ? 4 : 3, i2));
}
function T(e2, i2, s2) {
  if (__PRIVATE_looksLikeJsonObject(e2 = getModularInstance(e2))) return __PRIVATE_validatePlainObject("Unsupported field value:", i2, e2), __PRIVATE_parseObject(e2, i2);
  if (e2 instanceof FieldValue) return (function __PRIVATE_parseSentinelFieldValue(e3, i3) {
    if (!__PRIVATE_isWrite(i3.dataSource)) throw i3.createError(`${e3._methodName}() can only be used with update() and set()`);
    if (!i3.path) throw i3.createError(`${e3._methodName}() is not currently supported inside arrays`);
    const s3 = e3._toFieldTransform(i3);
    s3 && i3.fieldTransforms.push(s3);
  })(e2, i2), null;
  if (void 0 === e2 && i2.ignoreUndefinedProperties) return null;
  if (i2.path && i2.fieldMask.push(i2.path), e2 instanceof Array) {
    if (i2.settings.arrayElement && 4 !== i2.dataSource) throw i2.createError("Nested arrays are not supported");
    return (function __PRIVATE_parseArray(e3, i3) {
      const s3 = [];
      let V2 = 0;
      for (const R2 of e3) {
        let e4 = T(R2, i3.childContextForArray(V2));
        null == e4 && (e4 = { nullValue: "NULL_VALUE" }), s3.push(e4), V2++;
      }
      return { arrayValue: { values: s3 } };
    })(e2, i2);
  }
  return (function __PRIVATE_parseScalarValue(e3, i3) {
    if (null === (e3 = getModularInstance(e3))) return { nullValue: "NULL_VALUE" };
    if ("number" == typeof e3) return N(i3.serializer, e3);
    if ("boolean" == typeof e3) return { booleanValue: e3 };
    if ("string" == typeof e3) return { stringValue: e3 };
    if (e3 instanceof Date) {
      const s3 = Timestamp.fromDate(e3);
      return { timestampValue: toTimestamp(i3.serializer, s3) };
    }
    if (e3 instanceof Timestamp) {
      const s3 = new Timestamp(e3.seconds, 1e3 * Math.floor(e3.nanoseconds / 1e3));
      return { timestampValue: toTimestamp(i3.serializer, s3) };
    }
    if (__PRIVATE_isTemporalInstant(e3)) {
      const s3 = Timestamp.fromInstant(e3), V2 = new Timestamp(s3.seconds, 1e3 * Math.floor(s3.nanoseconds / 1e3));
      return { timestampValue: toTimestamp(i3.serializer, V2) };
    }
    if (e3 instanceof GeoPoint) return { geoPointValue: { latitude: e3.latitude, longitude: e3.longitude } };
    if (e3 instanceof Bytes) return 0 === e3.subtype ? { bytesValue: __PRIVATE_toBytes(i3.serializer, e3._byteString) } : (function __PRIVATE_parseBytesWithSubtype(e4, i4) {
      const s3 = i4.toUint8Array(), V2 = new Uint8Array(s3.length + 1);
      return V2[0] = i4.subtype, V2.set(s3, 1), { mapValue: { fields: { [gt]: { bytesValue: __PRIVATE_toBytes(e4, ByteString.fromUint8Array(V2)) } } } };
    })(i3.serializer, e3);
    if (e3 instanceof ue) {
      const s3 = i3.databaseId, V2 = e3.firestore._databaseId;
      if (!V2.isEqual(s3)) throw i3.createError(`Document reference is for database ${V2.projectId}/${V2.database} but should be for database ${s3.projectId}/${s3.database}`);
      return { referenceValue: __PRIVATE_toResourceName(e3.firestore._databaseId || i3.databaseId, e3._key.path) };
    }
    if (e3 instanceof W) return (function __PRIVATE_parseVectorValue(e4, i4) {
      const s3 = e4 instanceof W ? e4.toArray() : e4, V2 = { fields: { [Xe]: { stringValue: Ze }, [rt]: { arrayValue: { values: s3.map((e5) => {
        if ("number" != typeof e5) throw i4.createError("VectorValues must only contain numeric values.");
        return __PRIVATE_toDouble(i4.serializer, e5);
      }) } } } };
      return { mapValue: V2 };
    })(e3, i3);
    if (e3 instanceof RegexValue) return (function __PRIVATE_parseRegexValue(e4) {
      return { mapValue: { fields: { [ut]: { mapValue: { fields: { [lt]: { stringValue: e4.pattern }, [ct]: { stringValue: e4.options } } } } } } };
    })(e3);
    if (e3 instanceof BsonObjectId) return (function __PRIVATE_parseBsonObjectId(e4) {
      return { mapValue: { fields: { [_t]: { stringValue: e4.value } } } };
    })(e3);
    if (e3 instanceof Int32Value) return (function __PRIVATE_parseInt32Value(e4) {
      return { mapValue: { fields: { [ht]: __PRIVATE_toInteger(e4.value) } } };
    })(e3);
    if (e3 instanceof Decimal128Value) return (function __PRIVATE_parseDecimal128Value(e4) {
      return { mapValue: { fields: { [dt]: { stringValue: e4.stringValue } } } };
    })(e3);
    if (e3 instanceof BsonTimestamp) return (function __PRIVATE_parseBsonTimestamp(e4) {
      return { mapValue: { fields: { [ft]: { mapValue: { fields: { [mt]: __PRIVATE_toInteger(e4.seconds), [pt]: __PRIVATE_toInteger(e4.increment) } } } } } };
    })(e3);
    if (e3 instanceof MinKey) return (function __PRIVATE_parseMinKey() {
      return { mapValue: { fields: { [at]: { nullValue: "NULL_VALUE" } } } };
    })();
    if (e3 instanceof MaxKey) return (function __PRIVATE_parseMaxKey() {
      return { mapValue: { fields: { [ot]: { nullValue: "NULL_VALUE" } } } };
    })();
    if (__PRIVATE_isProtoValueSerializable(e3)) return e3._toProto(i3.serializer);
    throw i3.createError(`Unsupported field value: ${__PRIVATE_valueDescription(e3)}`);
  })(e2, i2);
}
function __PRIVATE_parseObject(e2, i2) {
  const s2 = {};
  return (function isEmpty(e3) {
    for (const i3 in e3) if (Object.prototype.hasOwnProperty.call(e3, i3)) return false;
    return true;
  })(e2) ? i2.path && i2.path.length > 0 && i2.fieldMask.push(i2.path) : forEach(e2, (e3, V2) => {
    const R2 = T(V2, i2.childContextForField(e3));
    null != R2 && (s2[e3] = R2);
  }), { mapValue: { fields: s2 } };
}
function __PRIVATE_isTemporalInstant(e2) {
  if ("object" != typeof e2 || null === e2) return false;
  if ("undefined" != typeof Temporal && "function" == typeof Temporal.Instant && e2 instanceof Temporal.Instant) return true;
  const i2 = e2;
  return "Temporal.Instant" === i2[Symbol.toStringTag] && "bigint" == typeof i2.vt;
}
function __PRIVATE_looksLikeJsonObject(e2) {
  return !("object" != typeof e2 || null === e2 || e2 instanceof Array || e2 instanceof Date || e2 instanceof Timestamp || e2 instanceof GeoPoint || e2 instanceof Bytes || e2 instanceof ue || e2 instanceof FieldValue || e2 instanceof W || e2 instanceof MinKey || e2 instanceof MaxKey || e2 instanceof Int32Value || e2 instanceof Decimal128Value || e2 instanceof RegexValue || e2 instanceof BsonObjectId || e2 instanceof BsonTimestamp || __PRIVATE_isTemporalInstant(e2) || __PRIVATE_isProtoValueSerializable(e2));
}
function __PRIVATE_validatePlainObject(e2, i2, s2) {
  if (!__PRIVATE_looksLikeJsonObject(s2) || !E(s2)) {
    const V2 = __PRIVATE_valueDescription(s2);
    throw "an object" === V2 ? i2.createError(e2 + " a custom object") : i2.createError(e2 + " " + V2);
  }
}
function _(e2, i2, s2) {
  if ((i2 = getModularInstance(i2)) instanceof D) return i2._internalPath;
  if ("string" == typeof i2) return __PRIVATE_fieldPathFromDotSeparatedString(e2, i2);
  throw createError("Field path arguments must be of type string or ", e2, false, void 0, s2);
}
const Nt = new RegExp("[~\\*/\\[\\]]");
function __PRIVATE_fieldPathFromDotSeparatedString(e2, i2, s2) {
  if (i2.search(Nt) >= 0) throw createError(`Invalid field path (${i2}). Paths must not contain '~', '*', '/', '[', or ']'`, e2, false, void 0, s2);
  try {
    return new D(...i2.split("."))._internalPath;
  } catch (V2) {
    throw createError(`Invalid field path (${i2}). Paths must not be empty, begin with '.', end with '.', or contain '..'`, e2, false, void 0, s2);
  }
}
function createError(e2, i2, s2, V2, R2) {
  const M2 = V2 && !V2.isEmpty(), Q2 = void 0 !== R2;
  let L2 = `Function ${i2}() called with invalid data`;
  s2 && (L2 += " (via `toFirestore()`)"), L2 += ". ";
  let U2 = "";
  return (M2 || Q2) && (U2 += " (found", M2 && (U2 += ` in field ${V2}`), Q2 && (U2 += ` in document ${R2}`), U2 += ")"), new k(Te, L2 + e2 + U2);
}
function __PRIVATE_fieldMaskContains(e2, i2) {
  return e2.some((e3) => e3.isEqual(i2));
}
class it {
  constructor(e2, i2, s2, V2, R2) {
    this._firestore = e2, this._userDataWriter = i2, this._key = s2, this._document = V2, this._converter = R2;
  }
  get id() {
    return this._key.path.lastSegment();
  }
  get ref() {
    return new ue(this._firestore, this._converter, this._key);
  }
  exists() {
    return null !== this._document;
  }
  data() {
    if (this._document) {
      if (this._converter) {
        const e2 = new QueryDocumentSnapshot(this._firestore, this._userDataWriter, this._key, this._document, null);
        return this._converter.fromFirestore(e2);
      }
      return this._userDataWriter.convertValue(this._document.data.value);
    }
  }
  _fieldsProto() {
    var _a, _b;
    return (_b = (_a = this._document) == null ? void 0 : _a.data.clone().value.mapValue.fields) != null ? _b : void 0;
  }
  get(e2) {
    if (this._document) {
      const i2 = this._document.data.field(_("DocumentSnapshot.get", e2));
      if (null !== i2) return this._userDataWriter.convertValue(i2);
    }
  }
}
class QueryDocumentSnapshot extends it {
  data() {
    return super.data();
  }
}
class QuerySnapshot {
  constructor(e2, i2) {
    this._docs = i2, this.query = e2;
  }
  get docs() {
    return [...this._docs];
  }
  get size() {
    return this.docs.length;
  }
  get empty() {
    return 0 === this.docs.length;
  }
  forEach(e2, i2) {
    this._docs.forEach(e2, i2);
  }
}
function snapshotEqual(e2, i2) {
  return e2 = getModularInstance(e2), i2 = getModularInstance(i2), e2 instanceof it && i2 instanceof it ? e2._firestore === i2._firestore && e2._key.isEqual(i2._key) && (null === e2._document ? null === i2._document : e2._document.isEqual(i2._document)) && e2._converter === i2._converter : e2 instanceof QuerySnapshot && i2 instanceof QuerySnapshot && l(e2.query, i2.query) && __PRIVATE_arrayEquals(e2.docs, i2.docs, snapshotEqual);
}
class AppliableConstraint {
}
class QueryConstraint extends AppliableConstraint {
}
function query(e2, i2, ...s2) {
  let V2 = [];
  i2 instanceof AppliableConstraint && V2.push(i2), V2 = V2.concat(s2), (function __PRIVATE_validateQueryConstraintArray(e3) {
    const i3 = e3.filter((e4) => e4 instanceof QueryCompositeFilterConstraint).length, s3 = e3.filter((e4) => e4 instanceof QueryFieldFilterConstraint).length;
    if (i3 > 1 || i3 > 0 && s3 > 0) throw new k(Te, "InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.");
  })(V2);
  for (const i3 of V2) e2 = i3._apply(e2);
  return e2;
}
class QueryFieldFilterConstraint extends QueryConstraint {
  constructor(e2, i2, s2) {
    super(), this._field = e2, this._op = i2, this._value = s2, this.type = "where";
  }
  static _create(e2, i2, s2) {
    return new QueryFieldFilterConstraint(e2, i2, s2);
  }
  _apply(e2) {
    const i2 = this._parse(e2);
    return __PRIVATE_validateNewFieldFilter(e2._query, i2), new Query(e2.firestore, e2.converter, __PRIVATE_queryWithAddedFilter(e2._query, i2));
  }
  _parse(e2) {
    const i2 = p(e2.firestore), s2 = (function __PRIVATE_newQueryFilter(e3, i3, s3, V2, R2, M2, Q2) {
      let L2;
      if ((function __PRIVATE_validateQueryOperator(e4, i4) {
        if ("number" == typeof e4 && isNaN(e4) && "==" !== i4 && "!=" !== i4 && "array-contains" !== i4) throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");
        if (null === e4 && "==" !== i4 && "!=" !== i4 && "array-contains" !== i4) throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.");
      })(Q2, M2), R2.isKeyField()) {
        if ("array-contains" === M2 || "array-contains-any" === M2) throw new k(Te, `Invalid Query. You can't perform '${M2}' queries on documentId().`);
        if ("in" === M2 || "not-in" === M2) {
          __PRIVATE_validateDisjunctiveFilterElements(Q2, M2);
          const i4 = [];
          for (const s4 of Q2) i4.push(__PRIVATE_parseDocumentIdValue(V2, e3, s4));
          L2 = { arrayValue: { values: i4 } };
        } else L2 = __PRIVATE_parseDocumentIdValue(V2, e3, Q2);
      } else "in" !== M2 && "not-in" !== M2 && "array-contains-any" !== M2 || __PRIVATE_validateDisjunctiveFilterElements(Q2, M2), L2 = __PRIVATE_parseQueryValue(s3, i3, Q2, "in" === M2 || "not-in" === M2);
      return oe.create(R2, M2, L2);
    })(e2._query, "where", i2, e2.firestore._databaseId, this._field, this._op, this._value);
    return s2;
  }
}
function where(e2, i2, s2) {
  const V2 = i2, R2 = _("where", e2);
  return QueryFieldFilterConstraint._create(R2, V2, s2);
}
class QueryCompositeFilterConstraint extends AppliableConstraint {
  constructor(e2, i2) {
    super(), this.type = e2, this._queryConstraints = i2;
  }
  static _create(e2, i2) {
    return new QueryCompositeFilterConstraint(e2, i2);
  }
  _parse(e2) {
    const i2 = this._queryConstraints.map((i3) => i3._parse(e2)).filter((e3) => e3.getFilters().length > 0);
    return 1 === i2.length ? i2[0] : ae.create(i2, this._getOperator());
  }
  _apply(e2) {
    const i2 = this._parse(e2);
    return 0 === i2.getFilters().length ? e2 : ((function __PRIVATE_validateNewFilter(e3, i3) {
      let s2 = e3;
      const V2 = i3.getFlattenedFilters();
      for (const e4 of V2) __PRIVATE_validateNewFieldFilter(s2, e4), s2 = __PRIVATE_queryWithAddedFilter(s2, e4);
    })(e2._query, i2), new Query(e2.firestore, e2.converter, __PRIVATE_queryWithAddedFilter(e2._query, i2)));
  }
  _getQueryConstraints() {
    return this._queryConstraints;
  }
  _getOperator() {
    return "and" === this.type ? "and" : "or";
  }
}
function or(...e2) {
  return e2.forEach((e3) => __PRIVATE_validateQueryFilterConstraint("or", e3)), QueryCompositeFilterConstraint._create("or", e2);
}
function and(...e2) {
  return e2.forEach((e3) => __PRIVATE_validateQueryFilterConstraint("and", e3)), QueryCompositeFilterConstraint._create("and", e2);
}
class QueryOrderByConstraint extends QueryConstraint {
  constructor(e2, i2) {
    super(), this._field = e2, this._direction = i2, this.type = "orderBy";
  }
  static _create(e2, i2) {
    return new QueryOrderByConstraint(e2, i2);
  }
  _apply(e2) {
    const i2 = (function __PRIVATE_newQueryOrderBy(e3, i3, s2) {
      if (null !== e3.startAt) throw new k(Te, "Invalid query. You must not call startAt() or startAfter() before calling orderBy().");
      if (null !== e3.endAt) throw new k(Te, "Invalid query. You must not call endAt() or endBefore() before calling orderBy().");
      return new OrderBy(i3, s2);
    })(e2._query, this._field, this._direction);
    return new Query(e2.firestore, e2.converter, (function __PRIVATE_queryWithAddedOrderBy(e3, i3) {
      const s2 = e3.explicitOrderBy.concat([i3]);
      return new __PRIVATE_QueryImpl(e3.path, e3.collectionGroup, s2, e3.filters.slice(), e3.limit, e3.limitType, e3.startAt, e3.endAt);
    })(e2._query, i2));
  }
}
function orderBy(e2, i2 = "asc") {
  const s2 = i2, V2 = _("orderBy", e2);
  return QueryOrderByConstraint._create(V2, s2);
}
class QueryLimitConstraint extends QueryConstraint {
  constructor(e2, i2, s2) {
    super(), this.type = e2, this._limit = i2, this._limitType = s2;
  }
  static _create(e2, i2, s2) {
    return new QueryLimitConstraint(e2, i2, s2);
  }
  _apply(e2) {
    return new Query(e2.firestore, e2.converter, (function __PRIVATE_queryWithLimit(e3, i2, s2) {
      return new __PRIVATE_QueryImpl(e3.path, e3.collectionGroup, e3.explicitOrderBy.slice(), e3.filters.slice(), i2, s2, e3.startAt, e3.endAt);
    })(e2._query, this._limit, this._limitType));
  }
}
function limit(e2) {
  return __PRIVATE_validatePositiveNumber("limit", e2), QueryLimitConstraint._create("limit", e2, "F");
}
function limitToLast(e2) {
  return __PRIVATE_validatePositiveNumber("limitToLast", e2), QueryLimitConstraint._create("limitToLast", e2, "L");
}
class QueryStartAtConstraint extends QueryConstraint {
  constructor(e2, i2, s2) {
    super(), this.type = e2, this._docOrFields = i2, this._inclusive = s2;
  }
  static _create(e2, i2, s2) {
    return new QueryStartAtConstraint(e2, i2, s2);
  }
  _apply(e2) {
    const i2 = __PRIVATE_newQueryBoundFromDocOrFields(e2, this.type, this._docOrFields, this._inclusive);
    return new Query(e2.firestore, e2.converter, (function __PRIVATE_queryWithStartAt(e3, i3) {
      return new __PRIVATE_QueryImpl(e3.path, e3.collectionGroup, e3.explicitOrderBy.slice(), e3.filters.slice(), e3.limit, e3.limitType, i3, e3.endAt);
    })(e2._query, i2));
  }
}
function startAt(...e2) {
  return QueryStartAtConstraint._create("startAt", e2, true);
}
function startAfter(...e2) {
  return QueryStartAtConstraint._create("startAfter", e2, false);
}
class QueryEndAtConstraint extends QueryConstraint {
  constructor(e2, i2, s2) {
    super(), this.type = e2, this._docOrFields = i2, this._inclusive = s2;
  }
  static _create(e2, i2, s2) {
    return new QueryEndAtConstraint(e2, i2, s2);
  }
  _apply(e2) {
    const i2 = __PRIVATE_newQueryBoundFromDocOrFields(e2, this.type, this._docOrFields, this._inclusive);
    return new Query(e2.firestore, e2.converter, (function __PRIVATE_queryWithEndAt(e3, i3) {
      return new __PRIVATE_QueryImpl(e3.path, e3.collectionGroup, e3.explicitOrderBy.slice(), e3.filters.slice(), e3.limit, e3.limitType, e3.startAt, i3);
    })(e2._query, i2));
  }
}
function endBefore(...e2) {
  return QueryEndAtConstraint._create("endBefore", e2, false);
}
function endAt(...e2) {
  return QueryEndAtConstraint._create("endAt", e2, true);
}
function __PRIVATE_newQueryBoundFromDocOrFields(e2, i2, s2, V2) {
  if (s2[0] = getModularInstance(s2[0]), s2[0] instanceof it) return (function __PRIVATE_newQueryBoundFromDocument(e3, i3, s3, V3, R2) {
    if (!V3) throw new k(Ee, `Can't use a DocumentSnapshot that doesn't exist for ${s3}().`);
    const M2 = [];
    for (const s4 of ie(e3)) if (s4.field.isKeyField()) M2.push(__PRIVATE_refValue(i3, V3.key));
    else {
      const e4 = V3.data.field(s4.field);
      if (__PRIVATE_isServerTimestamp(e4)) throw new k(Te, 'Invalid query. You are trying to start or end a query using a document for which the field "' + s4.field + '" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');
      if (null === e4) {
        const e5 = s4.field.canonicalString();
        throw new k(Te, `Invalid query. You are trying to start or end a query using a document for which the field '${e5}' (used as the orderBy) does not exist.`);
      }
      M2.push(e4);
    }
    return new Bound(M2, R2);
  })(e2._query, e2.firestore._databaseId, i2, s2[0]._document, V2);
  {
    const R2 = p(e2.firestore);
    return (function __PRIVATE_newQueryBoundFromFields(e3, i3, s3, V3, R3, M2) {
      const Q2 = e3.explicitOrderBy;
      if (R3.length > Q2.length) throw new k(Te, `Too many arguments provided to ${V3}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);
      const L2 = [];
      for (let M3 = 0; M3 < R3.length; M3++) {
        const U2 = R3[M3];
        if (Q2[M3].field.isKeyField()) {
          if ("string" != typeof U2) throw new k(Te, `Invalid query. Expected a string for document ID in ${V3}(), but got a ${typeof U2}`);
          if (!ne(e3) && -1 !== U2.indexOf("/")) throw new k(Te, `Invalid query. When querying a collection and ordering by documentId(), the value passed to ${V3}() must be a plain document ID, but '${U2}' contains a slash.`);
          const s4 = e3.path.child(ResourcePath.fromString(U2));
          if (!S.isDocumentKey(s4)) throw new k(Te, `Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${V3}() must result in a valid document path, but '${s4}' is not because it contains an odd number of segments.`);
          const R4 = new S(s4);
          L2.push(__PRIVATE_refValue(i3, R4));
        } else {
          const e4 = __PRIVATE_parseQueryValue(s3, V3, U2);
          L2.push(e4);
        }
      }
      return new Bound(L2, M2);
    })(e2._query, e2.firestore._databaseId, R2, i2, s2, V2);
  }
}
function __PRIVATE_parseDocumentIdValue(e2, i2, s2) {
  if ("string" == typeof (s2 = getModularInstance(s2))) {
    if ("" === s2) throw new k(Te, "Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");
    if (!ne(i2) && -1 !== s2.indexOf("/")) throw new k(Te, `Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${s2}' contains a '/' character.`);
    const V2 = i2.path.child(ResourcePath.fromString(s2));
    if (!S.isDocumentKey(V2)) throw new k(Te, `Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${V2}' is not because it has an odd number of segments (${V2.length}).`);
    return __PRIVATE_refValue(e2, new S(V2));
  }
  if (s2 instanceof ue) return __PRIVATE_refValue(e2, s2._key);
  throw new k(Te, `Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${__PRIVATE_valueDescription(s2)}.`);
}
function __PRIVATE_validateDisjunctiveFilterElements(e2, i2) {
  if (!Array.isArray(e2) || 0 === e2.length) throw new k(Te, `Invalid Query. A non-empty array is required for '${i2.toString()}' filters.`);
}
function __PRIVATE_validateNewFieldFilter(e2, i2) {
  const s2 = (function __PRIVATE_findOpInsideFilters(e3, i3) {
    for (const s3 of e3) for (const e4 of s3.getFlattenedFilters()) if (i3.indexOf(e4.op) >= 0) return e4.op;
    return null;
  })(e2.filters, (function __PRIVATE_conflictingOps(e3) {
    switch (e3) {
      case "!=":
        return ["!=", "not-in"];
      case "array-contains-any":
      case "in":
        return ["not-in"];
      case "not-in":
        return ["array-contains-any", "in", "not-in", "!="];
      default:
        return [];
    }
  })(i2.op));
  if (null !== s2) throw s2 === i2.op ? new k(Te, `Invalid query. You cannot use more than one '${i2.op.toString()}' filter.`) : new k(Te, `Invalid query. You cannot use '${i2.op.toString()}' filters with '${s2.toString()}' filters.`);
}
function __PRIVATE_validateQueryFilterConstraint(e2, i2) {
  if (!(i2 instanceof QueryFieldFilterConstraint || i2 instanceof QueryCompositeFilterConstraint)) throw new k(Te, `Function ${e2}() requires AppliableConstraints created with a call to 'where(...)', 'or(...)', or 'and(...)'.`);
}
class AbstractUserDataWriter {
  convertValue(e2, i2 = "none") {
    switch (__PRIVATE_typeOrder(e2)) {
      case 0:
        return null;
      case 2:
        return e2.booleanValue;
      case 3:
        if ("mapValue" in e2) {
          if (__PRIVATE_isInt32Value(e2)) return this.convertToInt32Value(e2.mapValue);
          if (__PRIVATE_isDecimal128Value(e2)) return this.convertToDecimal128Value(e2.mapValue);
        }
        return __PRIVATE_normalizeNumber(e2.integerValue || e2.doubleValue);
      case 4:
        return this.convertTimestamp(e2.timestampValue);
      case 6:
        return this.convertServerTimestamp(e2, i2);
      case 7:
        return e2.stringValue;
      case 8:
        return "bytesValue" in e2 ? this.convertBytes(__PRIVATE_normalizeByteString(e2.bytesValue)) : this.convertToBytesWithSubtype(e2.mapValue);
      case 9:
        return this.convertReference(e2.referenceValue);
      case 11:
        return this.convertGeoPoint(e2.geoPointValue);
      case 13:
        return this.convertArray(e2.arrayValue, i2);
      case 15:
        return this.convertObject(e2.mapValue, i2);
      case 14:
        return this.convertVectorValue(e2.mapValue);
      case 12:
        return this.convertToRegexValue(e2.mapValue);
      case 10:
        return this.convertToBsonObjectId(e2.mapValue);
      case 5:
        return this.convertToBsonTimestamp(e2.mapValue);
      case 16:
        return MaxKey.instance();
      case 1:
        return MinKey.instance();
      default:
        throw z(62114, { value: e2 });
    }
  }
  convertObject(e2, i2) {
    return this.convertObjectMap(e2.fields, i2);
  }
  convertObjectMap(e2, i2 = "none") {
    const s2 = {};
    return forEach(e2, (e3, V2) => {
      s2[e3] = this.convertValue(V2, i2);
    }), s2;
  }
  convertVectorValue(e2) {
    var _a, _b, _c;
    const i2 = (_c = (_b = (_a = e2.fields) == null ? void 0 : _a[rt].arrayValue) == null ? void 0 : _b.values) == null ? void 0 : _c.map((e3) => __PRIVATE_normalizeNumber(e3.doubleValue));
    return new W(i2);
  }
  convertToBsonObjectId(e2) {
    var _a, _b, _c;
    const i2 = (_c = (_b = (_a = e2.fields) == null ? void 0 : _a[_t]) == null ? void 0 : _b.stringValue) != null ? _c : "";
    return new BsonObjectId(i2);
  }
  convertToBytesWithSubtype(e2) {
    var _a;
    const i2 = (_a = e2.fields) == null ? void 0 : _a[gt], s2 = i2 == null ? void 0 : i2.bytesValue;
    if (!s2) throw new Error("Received incorrect bytesValue for Bytes with subtype");
    const V2 = __PRIVATE_normalizeByteString(s2).toUint8Array();
    if (0 === V2.length) throw new Error("Received empty bytesValue for Bytes with subtype");
    const R2 = V2[0], M2 = V2.slice(1);
    return new Bytes(ByteString.fromUint8Array(M2), R2);
  }
  convertToBsonTimestamp(e2) {
    var _a, _b, _c, _d, _e2, _f, _g;
    const i2 = (_a = e2.fields) == null ? void 0 : _a[ft], s2 = Number((_d = (_c = (_b = i2 == null ? void 0 : i2.mapValue) == null ? void 0 : _b.fields) == null ? void 0 : _c[mt]) == null ? void 0 : _d.integerValue), V2 = Number((_g = (_f = (_e2 = i2 == null ? void 0 : i2.mapValue) == null ? void 0 : _e2.fields) == null ? void 0 : _f[pt]) == null ? void 0 : _g.integerValue);
    return new BsonTimestamp(s2, V2);
  }
  convertToRegexValue(e2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k, _l;
    const i2 = (_f = (_e2 = (_d = (_c = (_b = (_a = e2.fields) == null ? void 0 : _a[ut]) == null ? void 0 : _b.mapValue) == null ? void 0 : _c.fields) == null ? void 0 : _d[lt]) == null ? void 0 : _e2.stringValue) != null ? _f : "", s2 = (_l = (_k = (_j = (_i = (_h = (_g = e2.fields) == null ? void 0 : _g[ut]) == null ? void 0 : _h.mapValue) == null ? void 0 : _i.fields) == null ? void 0 : _j[ct]) == null ? void 0 : _k.stringValue) != null ? _l : "";
    return new RegexValue(i2, s2);
  }
  convertToInt32Value(e2) {
    var _a, _b;
    const i2 = Number((_b = (_a = e2.fields) == null ? void 0 : _a[ht]) == null ? void 0 : _b.integerValue);
    return new Int32Value(i2);
  }
  convertToDecimal128Value(e2) {
    var _a, _b, _c;
    const i2 = (_c = (_b = (_a = e2.fields) == null ? void 0 : _a[dt]) == null ? void 0 : _b.stringValue) != null ? _c : "";
    return new Decimal128Value(i2);
  }
  convertGeoPoint(e2) {
    return new GeoPoint(__PRIVATE_normalizeNumber(e2.latitude), __PRIVATE_normalizeNumber(e2.longitude));
  }
  convertArray(e2, i2) {
    return (e2.values || []).map((e3) => this.convertValue(e3, i2));
  }
  convertServerTimestamp(e2, i2) {
    switch (i2) {
      case "previous":
        const s2 = __PRIVATE_getPreviousValue(e2);
        return null == s2 ? null : this.convertValue(s2, i2);
      case "estimate":
        return this.convertTimestamp(__PRIVATE_getLocalWriteTime(e2));
      default:
        return null;
    }
  }
  convertTimestamp(e2) {
    const i2 = __PRIVATE_normalizeTimestamp(e2);
    return new Timestamp(i2.seconds, i2.nanos);
  }
  convertDocumentKey(e2, i2) {
    const s2 = ResourcePath.fromString(e2);
    $(__PRIVATE_isValidResourceName(s2), 9688, { name: e2 });
    const V2 = new DatabaseId(s2.get(1), s2.get(3)), R2 = new S(s2.popFirst(5));
    return V2.isEqual(i2) || st(`A document reference to ${R2} refers to a different database (${V2.projectId}/${V2.database}), which is not supported. It will be treated as a reference in the current database (${i2.projectId}/${i2.database}) instead.`), R2;
  }
}
function w(e2, i2, s2) {
  let V2;
  return V2 = e2 ? s2 && (s2.merge || s2.mergeFields) ? e2.toFirestore(i2, s2) : e2.toFirestore(i2) : i2, V2;
}
class A extends AbstractUserDataWriter {
  constructor(e2) {
    super(), this.firestore = e2;
  }
  convertBytes(e2) {
    return new Bytes(e2);
  }
  convertReference(e2) {
    const i2 = this.convertDocumentKey(e2, this.firestore._databaseId);
    return new ue(this.firestore, null, i2);
  }
}
function getDoc(e2) {
  const i2 = d((e2 = f(e2, ue)).firestore), s2 = new A(e2.firestore);
  return C(i2, [e2._key]).then((i3) => {
    $(1 === i3.length, 15618);
    const V2 = i3[0];
    return new it(e2.firestore, s2, e2._key, V2.isFoundDocument() ? V2 : null, e2.converter);
  });
}
function getDocs(e2) {
  !(function __PRIVATE_validateHasExplicitOrderByForLimitToLast(e3) {
    if ("L" === e3.limitType && 0 === e3.explicitOrderBy.length) throw new k(ve, "limitToLast() queries require specifying at least one orderBy() clause");
  })((e2 = f(e2, Query))._query);
  const i2 = d(e2.firestore), s2 = new A(e2.firestore);
  return (async function __PRIVATE_invokeRunQueryRpc(e3, i3) {
    const s3 = __PRIVATE_debugCast(e3), { Xt: V2, parent: R2 } = __PRIVATE_toQueryTarget(s3.serializer, __PRIVATE_queryToTarget(i3));
    return (await s3.ve("RunQuery", s3.serializer.databaseId, R2, { structuredQuery: V2.structuredQuery })).filter((e4) => !!e4.document).map((e4) => (function fromDocument(e5, i4, s4) {
      const V3 = fromName(e5, i4.name), R3 = __PRIVATE_fromVersion(i4.updateTime), M2 = i4.createTime ? __PRIVATE_fromVersion(i4.createTime) : j.min(), Q2 = new u({ mapValue: { fields: i4.fields } }), L2 = MutableDocument.newFoundDocument(V3, R3, M2, Q2);
      return s4 ? L2.setHasCommittedMutations() : L2;
    })(s3.serializer, e4.document, void 0));
  })(i2, e2._query).then((i3) => {
    const V2 = i3.map((i4) => new QueryDocumentSnapshot(e2.firestore, s2, i4.key, i4, e2.converter));
    return "L" === e2._query.limitType && V2.reverse(), new QuerySnapshot(e2, V2);
  });
}
function setDoc(e2, i2, s2) {
  const V2 = w((e2 = f(e2, ue)).converter, i2, s2), R2 = y(p(e2.firestore), "setDoc", e2._key, V2, null !== e2.converter, s2);
  return O(d(e2.firestore), [R2.toMutation(e2._key, P.none())]);
}
function updateDoc(e2, i2, s2, ...V2) {
  const R2 = p((e2 = f(e2, ue)).firestore);
  let M2;
  return M2 = "string" == typeof (i2 = getModularInstance(i2)) || i2 instanceof D ? b(R2, "updateDoc", e2._key, i2, s2, V2) : v(R2, "updateDoc", e2._key, i2), O(d(e2.firestore), [M2.toMutation(e2._key, P.exists(true))]);
}
function deleteDoc(e2) {
  return O(d((e2 = f(e2, ue)).firestore), [new F(e2._key, P.none())]);
}
function addDoc(e2, i2) {
  const s2 = se(e2 = f(e2, _e)), V2 = w(e2.converter, i2), R2 = y(p(e2.firestore), "addDoc", s2._key, V2, null !== s2.converter, {});
  return O(d(e2.firestore), [R2.toMutation(s2._key, P.exists(false))]).then(() => s2);
}
function deleteField() {
  return new __PRIVATE_DeleteFieldValueImpl("deleteField");
}
function serverTimestamp() {
  return new __PRIVATE_ServerTimestampFieldValueImpl("serverTimestamp");
}
function arrayUnion(...e2) {
  return new __PRIVATE_ArrayUnionFieldValueImpl("arrayUnion", e2);
}
function arrayRemove(...e2) {
  return new __PRIVATE_ArrayRemoveFieldValueImpl("arrayRemove", e2);
}
function increment(e2) {
  return new __PRIVATE_NumericIncrementFieldValueImpl("increment", e2);
}
function minimum(e2) {
  return new __PRIVATE_NumericMinimumFieldValueImpl("minimum", e2);
}
function maximum(e2) {
  return new __PRIVATE_NumericMaximumFieldValueImpl("maximum", e2);
}
function B(e2) {
  return new W(e2);
}
const Ft = "4.21.0";
class __PRIVATE_Deferred {
  constructor() {
    this.promise = new Promise((e2, i2) => {
      this.resolve = e2, this.reject = i2;
    });
  }
}
class __PRIVATE_AggregateImpl {
  constructor(e2, i2, s2) {
    this.alias = e2, this.aggregateType = i2, this.fieldPath = s2;
  }
}
class __PRIVATE_ExponentialBackoff {
  constructor(e2, i2, s2 = 1e3, V2 = 1.5, R2 = 6e4) {
    this.t = e2, this.timerId = i2, this.i = s2, this.o = V2, this.h = R2, this.u = 0, this.l = null, this._ = Date.now(), this.reset();
  }
  reset() {
    this.u = 0;
  }
  m() {
    this.u = this.h;
  }
  A(e2) {
    this.cancel();
    const i2 = Math.floor(this.u + this.p()), s2 = Math.max(0, Date.now() - this._), V2 = Math.max(0, i2 - s2);
    V2 > 0 && a("ExponentialBackoff", `Backing off for ${V2} ms (base delay: ${this.u} ms, delay with jitter: ${i2} ms, last attempt: ${s2} ms ago)`), this.l = this.t.enqueueAfterDelay(this.timerId, V2, () => (this._ = Date.now(), e2())), this.u *= this.o, this.u < this.i && (this.u = this.i), this.u > this.h && (this.u = this.h);
  }
  T() {
    null !== this.l && (this.l.skipDelay(), this.l = null);
  }
  cancel() {
    null !== this.l && (this.l.cancel(), this.l = null);
  }
  p() {
    return (Math.random() - 0.5) * this.u;
  }
}
class AggregateField {
  constructor(e2 = "count", i2) {
    this._internalFieldPath = i2, this.type = "AggregateField", this.aggregateType = e2;
  }
}
class AggregateQuerySnapshot {
  constructor(e2, i2, s2) {
    this._userDataWriter = i2, this._data = s2, this.type = "AggregateQuerySnapshot", this.query = e2;
  }
  data() {
    return this._userDataWriter.convertObjectMap(this._data);
  }
  _fieldsProto() {
    return new u({ mapValue: { fields: this._data } }).clone().value.mapValue.fields;
  }
}
function getCount(e2) {
  return getAggregate(e2, { count: count() });
}
function getAggregate(e2, i2) {
  const s2 = f(e2.firestore, n), V2 = d(s2), R2 = (function g(e3, i3) {
    const s3 = [];
    for (const V3 in e3) Object.prototype.hasOwnProperty.call(e3, V3) && s3.push(i3(e3[V3], V3, e3));
    return s3;
  })(i2, (e3, i3) => new __PRIVATE_AggregateImpl(i3, e3.aggregateType, e3._internalFieldPath));
  return (async function m(e3, i3, s3) {
    var _a;
    const V3 = __PRIVATE_debugCast(e3), { request: R3, tr: M2, parent: Q2 } = (function __PRIVATE_toRunAggregationQueryRequest(e4, i4, s4) {
      const { Xt: V4, parent: R4 } = __PRIVATE_toQueryTarget(e4, i4), M3 = {}, Q3 = [];
      let L3 = 0;
      return s4.forEach((e5) => {
        const i5 = "aggregate_" + L3++;
        M3[i5] = e5.alias, "count" === e5.aggregateType ? Q3.push({ alias: i5, count: {} }) : "avg" === e5.aggregateType ? Q3.push({ alias: i5, avg: { field: __PRIVATE_toFieldPathReference(e5.fieldPath) } }) : "sum" === e5.aggregateType && Q3.push({ alias: i5, sum: { field: __PRIVATE_toFieldPathReference(e5.fieldPath) } });
      }), { request: { structuredAggregationQuery: { aggregations: Q3, structuredQuery: V4.structuredQuery }, parent: V4.parent }, tr: M3, parent: R4 };
    })(V3.serializer, (function __PRIVATE_queryToAggregateTarget(e4) {
      const i4 = __PRIVATE_debugCast(e4);
      return i4.Jt || (i4.Jt = __PRIVATE__queryToTarget(i4, e4.explicitOrderBy)), i4.Jt;
    })(i3), s3);
    V3.connection.Ae || delete R3.parent;
    const L2 = (await V3.ve("RunAggregationQuery", V3.serializer.databaseId, Q2, R3, 1)).filter((e4) => !!e4.result);
    $(1 === L2.length, 64727);
    const U2 = (_a = L2[0].result) == null ? void 0 : _a.aggregateFields;
    return Object.keys(U2).reduce((e4, i4) => (e4[M2[i4]] = U2[i4], e4), {});
  })(V2, e2._query, R2).then((i3) => (function __PRIVATE_convertToAggregateQuerySnapshot(e3, i4, s3) {
    const V3 = new A(e3);
    return new AggregateQuerySnapshot(i4, V3, s3);
  })(s2, e2, i3));
}
function sum(e2) {
  return new AggregateField("sum", _("sum", e2));
}
function average(e2) {
  return new AggregateField("avg", _("average", e2));
}
function count() {
  return new AggregateField("count");
}
function aggregateFieldEqual(e2, i2) {
  var _a, _b;
  return e2 instanceof AggregateField && i2 instanceof AggregateField && e2.aggregateType === i2.aggregateType && ((_a = e2._internalFieldPath) == null ? void 0 : _a.canonicalString()) === ((_b = i2._internalFieldPath) == null ? void 0 : _b.canonicalString());
}
function aggregateQuerySnapshotEqual(e2, i2) {
  return l(e2.query, i2.query) && deepEqual(e2.data(), i2.data());
}
class WriteBatch {
  constructor(e2, i2) {
    this._firestore = e2, this._commitHandler = i2, this._mutations = [], this._committed = false, this._dataReader = p(e2);
  }
  set(e2, i2, s2) {
    this._verifyNotCommitted();
    const V2 = __PRIVATE_validateReference(e2, this._firestore), R2 = w(V2.converter, i2, s2), M2 = y(this._dataReader, "WriteBatch.set", V2._key, R2, null !== V2.converter, s2);
    return this._mutations.push(M2.toMutation(V2._key, P.none())), this;
  }
  update(e2, i2, s2, ...V2) {
    this._verifyNotCommitted();
    const R2 = __PRIVATE_validateReference(e2, this._firestore);
    let M2;
    return M2 = "string" == typeof (i2 = getModularInstance(i2)) || i2 instanceof D ? b(this._dataReader, "WriteBatch.update", R2._key, i2, s2, V2) : v(this._dataReader, "WriteBatch.update", R2._key, i2), this._mutations.push(M2.toMutation(R2._key, P.exists(true))), this;
  }
  delete(e2) {
    this._verifyNotCommitted();
    const i2 = __PRIVATE_validateReference(e2, this._firestore);
    return this._mutations = this._mutations.concat(new F(i2._key, P.none())), this;
  }
  commit() {
    return this._verifyNotCommitted(), this._committed = true, this._mutations.length > 0 ? this._commitHandler(this._mutations) : Promise.resolve();
  }
  _verifyNotCommitted() {
    if (this._committed) throw new k(Re, "A write batch can no longer be used after commit() has been called.");
  }
}
function __PRIVATE_validateReference(e2, i2) {
  if ((e2 = getModularInstance(e2)).firestore !== i2) throw new k(Te, "Provided document reference is from a different Firestore instance.");
  return e2;
}
function writeBatch(e2) {
  const i2 = d(e2 = f(e2, n));
  return new WriteBatch(e2, (e3) => O(i2, e3));
}
let kt = class Transaction {
  constructor(e2) {
    this.datastore = e2, this.readVersions = /* @__PURE__ */ new Map(), this.mutations = [], this.committed = false, this.lastTransactionError = null, this.writtenDocs = /* @__PURE__ */ new Set();
  }
  async lookup(e2) {
    if (this.ensureCommitNotCalled(), this.mutations.length > 0) throw this.lastTransactionError = new k(Te, "Firestore transactions require all reads to be executed before all writes."), this.lastTransactionError;
    const i2 = await C(this.datastore, e2);
    return i2.forEach((e3) => this.recordVersion(e3)), i2;
  }
  set(e2, i2) {
    this.write(i2.toMutation(e2, this.precondition(e2))), this.writtenDocs.add(e2.toString());
  }
  update(e2, i2) {
    try {
      this.write(i2.toMutation(e2, this.preconditionForUpdate(e2)));
    } catch (e3) {
      this.lastTransactionError = e3;
    }
    this.writtenDocs.add(e2.toString());
  }
  delete(e2) {
    this.write(new F(e2, this.precondition(e2))), this.writtenDocs.add(e2.toString());
  }
  async commit() {
    if (this.ensureCommitNotCalled(), this.lastTransactionError) throw this.lastTransactionError;
    const e2 = this.readVersions;
    this.mutations.forEach((i2) => {
      e2.delete(i2.key.toString());
    }), e2.forEach((e3, i2) => {
      const s2 = S.fromPath(i2);
      this.mutations.push(new q(s2, this.precondition(s2)));
    }), await O(this.datastore, this.mutations), this.committed = true;
  }
  recordVersion(e2) {
    let i2;
    if (e2.isFoundDocument()) i2 = e2.version;
    else {
      if (!e2.isNoDocument()) throw z(50498, { R: e2.constructor.name });
      i2 = j.min();
    }
    const s2 = this.readVersions.get(e2.key.toString());
    if (s2) {
      if (!i2.isEqual(s2)) throw new k(be, "Document version changed between two reads.");
    } else this.readVersions.set(e2.key.toString(), i2);
  }
  precondition(e2) {
    const i2 = this.readVersions.get(e2.toString());
    return !this.writtenDocs.has(e2.toString()) && i2 ? i2.isEqual(j.min()) ? P.exists(false) : P.updateTime(i2) : P.none();
  }
  preconditionForUpdate(e2) {
    const i2 = this.readVersions.get(e2.toString());
    if (!this.writtenDocs.has(e2.toString()) && i2) {
      if (i2.isEqual(j.min())) throw new k(Te, "Can't update a document that doesn't exist.");
      return P.updateTime(i2);
    }
    return P.exists(true);
  }
  write(e2) {
    this.ensureCommitNotCalled(), this.mutations.push(e2);
  }
  ensureCommitNotCalled() {
  }
};
const Ct = { maxAttempts: 5 };
class __PRIVATE_TransactionRunner {
  constructor(e2, i2, s2, V2, R2) {
    this.asyncQueue = e2, this.datastore = i2, this.options = s2, this.updateFunction = V2, this.deferred = R2, this.I = s2.maxAttempts, this.P = new __PRIVATE_ExponentialBackoff(this.asyncQueue, "transaction_retry");
  }
  V() {
    this.I -= 1, this.D();
  }
  D() {
    this.P.A(async () => {
      const e2 = new kt(this.datastore), i2 = this.v(e2);
      i2 && i2.then((i3) => {
        this.asyncQueue.enqueueAndForget(() => e2.commit().then(() => {
          this.deferred.resolve(i3);
        }).catch((e3) => {
          this.F(e3);
        }));
      }).catch((e3) => {
        this.F(e3);
      });
    });
  }
  v(e2) {
    try {
      const i2 = this.updateFunction(e2);
      return !tt(i2) && i2.catch && i2.then ? i2 : (this.deferred.reject(Error("Transaction callback must return a Promise")), null);
    } catch (e3) {
      return this.deferred.reject(e3), null;
    }
  }
  F(e2) {
    this.I > 0 && this.B(e2) ? (this.I -= 1, this.asyncQueue.enqueueAndForget(() => (this.D(), Promise.resolve()))) : this.deferred.reject(e2);
  }
  B(e2) {
    if ("FirebaseError" === (e2 == null ? void 0 : e2.name)) {
      const i2 = e2.code;
      return "aborted" === i2 || "failed-precondition" === i2 || "already-exists" === i2 || !(function et(e3) {
        switch (e3) {
          case me:
            return z(64938);
          case pe:
          case ge:
          case ye:
          case Pe:
          case Se:
          case xe:
          case Ae:
            return false;
          case Te:
          case Ee:
          case Ve:
          case Ie:
          case Re:
          case be:
          case we:
          case ve:
          case Ne:
            return true;
          default:
            return z(15467, { code: e3 });
        }
      })(i2);
    }
    return false;
  }
}
function getDocument() {
  return "undefined" != typeof document ? document : null;
}
class DelayedOperation {
  constructor(e2, i2, s2, V2, R2) {
    this.asyncQueue = e2, this.timerId = i2, this.targetTimeMs = s2, this.op = V2, this.removalCallback = R2, this.deferred = new __PRIVATE_Deferred(), this.then = this.deferred.promise.then.bind(this.deferred.promise), this.deferred.promise.catch((e3) => {
    });
  }
  get promise() {
    return this.deferred.promise;
  }
  static createAndSchedule(e2, i2, s2, V2, R2) {
    const M2 = Date.now() + s2, Q2 = new DelayedOperation(e2, i2, M2, V2, R2);
    return Q2.start(s2), Q2;
  }
  start(e2) {
    this.timerHandle = setTimeout(() => this.handleDelayElapsed(), e2);
  }
  skipDelay() {
    return this.handleDelayElapsed();
  }
  cancel(e2) {
    null !== this.timerHandle && (this.clearTimeout(), this.deferred.reject(new k(pe, "Operation cancelled" + (e2 ? ": " + e2 : ""))));
  }
  handleDelayElapsed() {
    this.asyncQueue.enqueueAndForget(() => null !== this.timerHandle ? (this.clearTimeout(), this.op().then((e2) => this.deferred.resolve(e2))) : Promise.resolve());
  }
  clearTimeout() {
    null !== this.timerHandle && (this.removalCallback(this), clearTimeout(this.timerHandle), this.timerHandle = null);
  }
}
const Dt = "AsyncQueue";
class __PRIVATE_AsyncQueueImpl {
  constructor(e2 = Promise.resolve()) {
    this.k = [], this.O = false, this.C = [], this.S = null, this.q = false, this.M = false, this.N = [], this.P = new __PRIVATE_ExponentialBackoff(this, "async_queue_retry"), this.L = () => {
      const e3 = getDocument();
      e3 && a(Dt, "Visibility state changed to " + e3.visibilityState), this.P.T();
    }, this.W = e2;
    const i2 = getDocument();
    i2 && "function" == typeof i2.addEventListener && i2.addEventListener("visibilitychange", this.L);
  }
  get isShuttingDown() {
    return this.O;
  }
  enqueueAndForget(e2) {
    this.enqueue(e2);
  }
  enqueueAndForgetEvenWhileRestricted(e2) {
    this.U(), this.j(e2);
  }
  enterRestrictedMode(e2) {
    if (!this.O) {
      this.O = true, this.M = e2 || false;
      const i2 = getDocument();
      i2 && "function" == typeof i2.removeEventListener && i2.removeEventListener("visibilitychange", this.L);
    }
  }
  enqueue(e2) {
    if (this.U(), this.O) return new Promise(() => {
    });
    const i2 = new __PRIVATE_Deferred();
    return this.j(() => this.O && this.M ? Promise.resolve() : (e2().then(i2.resolve, i2.reject), i2.promise)).then(() => i2.promise);
  }
  enqueueRetryable(e2) {
    this.enqueueAndForget(() => (this.k.push(e2), this.$()));
  }
  async $() {
    if (0 !== this.k.length) {
      try {
        await this.k[0](), this.k.shift(), this.P.reset();
      } catch (e2) {
        if (!(function __PRIVATE_isIndexedDbTransactionError(e3) {
          return "IndexedDbTransactionError" === e3.name;
        })(e2)) throw e2;
        a(Dt, "Operation failed with retryable error: " + e2);
      }
      this.k.length > 0 && this.P.A(() => this.$());
    }
  }
  j(e2) {
    const i2 = this.W.then(() => (this.q = true, e2().catch((e3) => {
      this.S = e3, this.q = false;
      throw st("INTERNAL UNHANDLED ERROR: ", __PRIVATE_getMessageOrStack(e3)), e3;
    }).then((e3) => (this.q = false, e3))));
    return this.W = i2, i2;
  }
  enqueueAfterDelay(e2, i2, s2) {
    this.U(), this.N.indexOf(e2) > -1 && (i2 = 0);
    const V2 = DelayedOperation.createAndSchedule(this, e2, i2, s2, (e3) => this.G(e3));
    return this.C.push(V2), V2;
  }
  U() {
    this.S && z(47125, { K: __PRIVATE_getMessageOrStack(this.S) });
  }
  verifyOperationInProgress() {
  }
  async H() {
    let e2;
    do {
      e2 = this.W, await e2;
    } while (e2 !== this.W);
  }
  J(e2) {
    for (const i2 of this.C) if (i2.timerId === e2) return true;
    return false;
  }
  X(e2) {
    return this.H().then(() => {
      this.C.sort((e3, i2) => e3.targetTimeMs - i2.targetTimeMs);
      for (const i2 of this.C) if (i2.skipDelay(), "all" !== e2 && i2.timerId === e2) break;
      return this.H();
    });
  }
  Y(e2) {
    this.N.push(e2);
  }
  G(e2) {
    const i2 = this.C.indexOf(e2);
    this.C.splice(i2, 1);
  }
}
function __PRIVATE_getMessageOrStack(e2) {
  let i2 = e2.message || "";
  return e2.stack && (i2 = e2.stack.includes(e2.message) ? e2.stack : e2.message + "\n" + e2.stack), i2;
}
class Transaction2 {
  constructor(e2, i2) {
    this._firestore = e2, this._transaction = i2, this._dataReader = p(e2);
  }
  get(e2) {
    const i2 = __PRIVATE_validateReference(e2, this._firestore), s2 = new A(this._firestore);
    return this._transaction.lookup([i2._key]).then((e3) => {
      if (!e3 || 1 !== e3.length) return z(24041);
      const V2 = e3[0];
      if (V2.isFoundDocument()) return new it(this._firestore, s2, V2.key, V2, i2.converter);
      if (V2.isNoDocument()) return new it(this._firestore, s2, i2._key, null, i2.converter);
      throw z(18433, { doc: V2 });
    });
  }
  set(e2, i2, s2) {
    const V2 = __PRIVATE_validateReference(e2, this._firestore), R2 = w(V2.converter, i2, s2), M2 = y(this._dataReader, "Transaction.set", V2._key, R2, null !== V2.converter, s2);
    return this._transaction.set(V2._key, M2), this;
  }
  update(e2, i2, s2, ...V2) {
    const R2 = __PRIVATE_validateReference(e2, this._firestore);
    let M2;
    return M2 = "string" == typeof (i2 = getModularInstance(i2)) || i2 instanceof D ? b(this._dataReader, "Transaction.update", R2._key, i2, s2, V2) : v(this._dataReader, "Transaction.update", R2._key, i2), this._transaction.update(R2._key, M2), this;
  }
  delete(e2) {
    const i2 = __PRIVATE_validateReference(e2, this._firestore);
    return this._transaction.delete(i2._key), this;
  }
}
function runTransaction(e2, i2, s2) {
  const V2 = d(e2 = f(e2, n)), R2 = { ...Ct, ...s2 };
  !(function __PRIVATE_validateTransactionOptions(e3) {
    if (e3.maxAttempts < 1) throw new k(Te, "Max attempts must be at least 1");
  })(R2);
  const M2 = new __PRIVATE_Deferred();
  return new __PRIVATE_TransactionRunner((function __PRIVATE_newAsyncQueue() {
    return new __PRIVATE_AsyncQueueImpl();
  })(), V2, R2, (s3) => i2(new Transaction2(e2, s3)), M2).V(), M2.promise;
}
!(function __PRIVATE_registerFirestore() {
  (function c(e2) {
    de = e2;
  })(`${M}_lite`), V(new Component("firestore/lite", (e2, { instanceIdentifier: i2, options: s2 }) => {
    const V2 = e2.getProvider("app").getImmediate(), R2 = new n(new r(e2.getProvider("auth-internal")), new o(V2, e2.getProvider("app-check-internal")), (function h(e3, i3) {
      if (!Object.prototype.hasOwnProperty.apply(e3.options, ["projectId"])) throw new k(Te, '"projectId" not provided in firebase.initializeApp.');
      return new DatabaseId(e3.options.projectId, i3);
    })(V2, i2), V2);
    return s2 && R2._setSettings(s2), R2;
  }, "PUBLIC").setMultipleInstances(true)), R("firestore-lite", Ft, ""), R("firestore-lite", Ft, "esm2020");
})();
export { AggregateField, AggregateQuerySnapshot, BsonObjectId, BsonTimestamp, Bytes, _e as CollectionReference, Decimal128Value, ue as DocumentReference, it as DocumentSnapshot, D as FieldPath, FieldValue, n as Firestore, k as FirestoreError, GeoPoint, Int32Value, MaxKey, MinKey, Query, QueryCompositeFilterConstraint, QueryConstraint, QueryDocumentSnapshot, QueryEndAtConstraint, QueryFieldFilterConstraint, QueryLimitConstraint, QueryOrderByConstraint, QuerySnapshot, QueryStartAtConstraint, RegexValue, Timestamp, Transaction2 as Transaction, W as VectorValue, WriteBatch, addDoc, aggregateFieldEqual, aggregateQuerySnapshotEqual, and, arrayRemove, arrayUnion, average, collection, collectionGroup, connectFirestoreEmulator, count, deleteDoc, deleteField, se as doc, documentId, endAt, endBefore, getAggregate, getCount, getDoc, getDocs, getFirestore, increment, initializeFirestore, limit, limitToLast, maximum, minimum, or, orderBy, query, l as queryEqual, refEqual, runTransaction, serverTimestamp, setDoc, setLogLevel, snapshotEqual, startAfter, startAt, sum, terminate, updateDoc, B as vector, where, writeBatch };
