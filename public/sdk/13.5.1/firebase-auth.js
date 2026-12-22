import { _registerComponent as e, registerVersion as t, SDK_VERSION as r, _isFirebaseServerApp as n, _getProvider, getApp as i, _setTrustedScriptSrc as s } from "./firebase-app.js";
const o = { byteToCharMap_: null, charToByteMap_: null, byteToCharMapWebSafe_: null, charToByteMapWebSafe_: null, ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", get ENCODED_VALS() {
  return this.ENCODED_VALS_BASE + "+/=";
}, get ENCODED_VALS_WEBSAFE() {
  return this.ENCODED_VALS_BASE + "-_.";
}, HAS_NATIVE_SUPPORT: "function" == typeof atob, encodeByteArray(e2, t2) {
  if (!Array.isArray(e2)) throw Error("encodeByteArray takes an array as a parameter");
  this.init_();
  const r2 = t2 ? this.byteToCharMapWebSafe_ : this.byteToCharMap_, n2 = [];
  for (let t3 = 0; t3 < e2.length; t3 += 3) {
    const i2 = e2[t3], s2 = t3 + 1 < e2.length, o2 = s2 ? e2[t3 + 1] : 0, a2 = t3 + 2 < e2.length, c2 = a2 ? e2[t3 + 2] : 0, u2 = i2 >> 2, d2 = (3 & i2) << 4 | o2 >> 4;
    let l2 = (15 & o2) << 2 | c2 >> 6, h2 = 63 & c2;
    a2 || (h2 = 64, s2 || (l2 = 64)), n2.push(r2[u2], r2[d2], r2[l2], r2[h2]);
  }
  return n2.join("");
}, encodeString(e2, t2) {
  return this.HAS_NATIVE_SUPPORT && !t2 ? btoa(e2) : this.encodeByteArray((function(e3) {
    const t3 = [];
    let r2 = 0;
    for (let n2 = 0; n2 < e3.length; n2++) {
      let i2 = e3.charCodeAt(n2);
      i2 < 128 ? t3[r2++] = i2 : i2 < 2048 ? (t3[r2++] = i2 >> 6 | 192, t3[r2++] = 63 & i2 | 128) : 55296 == (64512 & i2) && n2 + 1 < e3.length && 56320 == (64512 & e3.charCodeAt(n2 + 1)) ? (i2 = 65536 + ((1023 & i2) << 10) + (1023 & e3.charCodeAt(++n2)), t3[r2++] = i2 >> 18 | 240, t3[r2++] = i2 >> 12 & 63 | 128, t3[r2++] = i2 >> 6 & 63 | 128, t3[r2++] = 63 & i2 | 128) : (t3[r2++] = i2 >> 12 | 224, t3[r2++] = i2 >> 6 & 63 | 128, t3[r2++] = 63 & i2 | 128);
    }
    return t3;
  })(e2), t2);
}, decodeString(e2, t2) {
  return this.HAS_NATIVE_SUPPORT && !t2 ? atob(e2) : (function(e3) {
    const t3 = [];
    let r2 = 0, n2 = 0;
    for (; r2 < e3.length; ) {
      const i2 = e3[r2++];
      if (i2 < 128) t3[n2++] = String.fromCharCode(i2);
      else if (i2 > 191 && i2 < 224) {
        const s2 = e3[r2++];
        t3[n2++] = String.fromCharCode((31 & i2) << 6 | 63 & s2);
      } else if (i2 > 239 && i2 < 365) {
        const s2 = ((7 & i2) << 18 | (63 & e3[r2++]) << 12 | (63 & e3[r2++]) << 6 | 63 & e3[r2++]) - 65536;
        t3[n2++] = String.fromCharCode(55296 + (s2 >> 10)), t3[n2++] = String.fromCharCode(56320 + (1023 & s2));
      } else {
        const s2 = e3[r2++], o2 = e3[r2++];
        t3[n2++] = String.fromCharCode((15 & i2) << 12 | (63 & s2) << 6 | 63 & o2);
      }
    }
    return t3.join("");
  })(this.decodeStringToByteArray(e2, t2));
}, decodeStringToByteArray(e2, t2) {
  this.init_();
  const r2 = t2 ? this.charToByteMapWebSafe_ : this.charToByteMap_, n2 = [];
  for (let t3 = 0; t3 < e2.length; ) {
    const i2 = r2[e2.charAt(t3++)], s2 = t3 < e2.length ? r2[e2.charAt(t3)] : 0;
    ++t3;
    const o2 = t3 < e2.length ? r2[e2.charAt(t3)] : 64;
    ++t3;
    const a2 = t3 < e2.length ? r2[e2.charAt(t3)] : 64;
    if (++t3, null == i2 || null == s2 || null == o2 || null == a2) throw new DecodeBase64StringError();
    const c2 = i2 << 2 | s2 >> 4;
    if (n2.push(c2), 64 !== o2) {
      const e3 = s2 << 4 & 240 | o2 >> 2;
      if (n2.push(e3), 64 !== a2) {
        const e4 = o2 << 6 & 192 | a2;
        n2.push(e4);
      }
    }
  }
  return n2;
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
const base64Decode = function(e2) {
  try {
    return o.decodeString(e2, true);
  } catch (e3) {
    console.error("base64Decode failed: ", e3);
  }
  return null;
};
const getDefaultsFromGlobal = () => (function getGlobal() {
  if ("undefined" != typeof self) return self;
  if ("undefined" != typeof window) return window;
  if ("undefined" != typeof global) return global;
  throw new Error("Unable to locate global object.");
})().__FIREBASE_DEFAULTS__, a = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i, c = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i, u = /* @__PURE__ */ new Set();
function warnAboutCookieOnce(e2) {
  u.has(e2) || (u.add(e2), console.warn(`[@firebase/util] ${e2}`));
}
function isLoopbackHostWithPort(e2) {
  if ("string" != typeof e2) return false;
  const t2 = c.exec(e2);
  if (!t2) return false;
  const r2 = Number(t2[1]);
  return r2 >= 1 && r2 <= 65535;
}
const getDefaultsFromCookie = () => {
  if ("undefined" == typeof document) return;
  let e2;
  try {
    e2 = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
  } catch (e3) {
    return;
  }
  const t2 = e2 && base64Decode(e2[1]);
  return t2 ? (function sanitizeCookieDefaults(e3) {
    var _a;
    if (!e3 || "object" != typeof e3 || Array.isArray(e3)) return;
    const t3 = e3;
    if ("forceEnvironment" in t3 && (warnAboutCookieOnce("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."), delete t3.forceEnvironment), "emulatorHosts" in t3) {
      const e4 = "undefined" != typeof location && location ? location.hostname : (_a = document.location) == null ? void 0 : _a.hostname;
      if (e4 && a.test(e4)) if (!t3.emulatorHosts || "object" != typeof t3.emulatorHosts || Array.isArray(t3.emulatorHosts)) delete t3.emulatorHosts;
      else {
        for (const e5 of Object.keys(t3.emulatorHosts)) {
          const r2 = t3.emulatorHosts[e5];
          isLoopbackHostWithPort(r2) || (warnAboutCookieOnce(`Ignoring \`emulatorHosts.${e5}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r2)}' is not a loopback host, so '${e5}' will connect to production. Call connect*Emulator() to use an emulator on another host.`), delete t3.emulatorHosts[e5]);
        }
        0 === Object.keys(t3.emulatorHosts).length && delete t3.emulatorHosts;
      }
      else warnAboutCookieOnce(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${e4 || "unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`), delete t3.emulatorHosts;
    }
    return Object.keys(t3).length > 0 ? t3 : void 0;
  })(JSON.parse(t2)) : void 0;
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
}, getExperimentalSetting = (e2) => {
  var _a;
  return (_a = getDefaults()) == null ? void 0 : _a[`_${e2}`];
};
class Deferred {
  constructor() {
    this.reject = () => {
    }, this.resolve = () => {
    }, this.promise = new Promise((e2, t2) => {
      this.resolve = e2, this.reject = t2;
    });
  }
  wrapCallback(e2) {
    return (t2, r2) => {
      t2 ? this.reject(t2) : this.resolve(r2), "function" == typeof e2 && (this.promise.catch(() => {
      }), 1 === e2.length ? e2(t2) : e2(t2, r2));
    };
  }
}
function getUA() {
  return "undefined" != typeof navigator && "string" == typeof navigator.userAgent ? navigator.userAgent : "";
}
class FirebaseError extends Error {
  constructor(e2, t2, r2) {
    super(t2), this.code = e2, this.customData = r2, this.name = "FirebaseError", Object.setPrototypeOf(this, FirebaseError.prototype), Error.captureStackTrace && Error.captureStackTrace(this, ErrorFactory.prototype.create);
  }
}
class ErrorFactory {
  constructor(e2, t2, r2) {
    this.service = e2, this.serviceName = t2, this.errors = r2;
  }
  create(e2, ...t2) {
    const r2 = t2[0] || {}, n2 = `${this.service}/${e2}`, i2 = this.errors[e2], s2 = i2 ? (function replaceTemplate(e3, t3) {
      try {
        let r3 = 0, n3 = "";
        for (; r3 < e3.length; ) {
          const i3 = e3.indexOf("{$", r3);
          if (-1 === i3) {
            n3 += e3.substring(r3);
            break;
          }
          const s3 = e3.indexOf("}", i3 + 2);
          if (-1 === s3) {
            n3 += e3.substring(r3);
            break;
          }
          const o3 = e3.substring(i3 + 2, s3), a2 = t3[o3];
          n3 += e3.substring(r3, i3) + (null != a2 ? String(a2) : `<${o3}?>`), r3 = s3 + 1;
        }
        return n3;
      } catch (t4) {
        return e3;
      }
    })(i2, r2) : "Error", o2 = `${this.serviceName}: ${s2} (${n2}).`;
    return new FirebaseError(n2, o2, r2);
  }
}
function deepEqual(e2, t2) {
  if (e2 === t2) return true;
  const r2 = Object.keys(e2), n2 = Object.keys(t2);
  for (const i2 of r2) {
    if (!n2.includes(i2)) return false;
    const r3 = e2[i2], s2 = t2[i2];
    if (isObject(r3) && isObject(s2)) {
      if (!deepEqual(r3, s2)) return false;
    } else if (r3 !== s2) return false;
  }
  for (const e3 of n2) if (!r2.includes(e3)) return false;
  return true;
}
function isObject(e2) {
  return null !== e2 && "object" == typeof e2;
}
function querystring(e2) {
  const t2 = [];
  for (const [r2, n2] of Object.entries(e2)) Array.isArray(n2) ? n2.forEach((e3) => {
    t2.push(encodeURIComponent(r2) + "=" + encodeURIComponent(e3));
  }) : t2.push(encodeURIComponent(r2) + "=" + encodeURIComponent(n2));
  return t2.length ? "&" + t2.join("&") : "";
}
function querystringDecode(e2) {
  const t2 = {};
  return e2.replace(/^\?/, "").split("&").forEach((e3) => {
    if (e3) {
      const [r2, n2] = e3.split("=");
      t2[decodeURIComponent(r2)] = decodeURIComponent(n2);
    }
  }), t2;
}
function extractQuerystring(e2) {
  const t2 = e2.indexOf("?");
  if (!t2) return "";
  const r2 = e2.indexOf("#", t2);
  return e2.substring(t2, r2 > 0 ? r2 : void 0);
}
class ObserverProxy {
  constructor(e2, t2) {
    this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = false, this.onNoObservers = t2, this.task.then(() => {
      e2(this);
    }).catch((e3) => {
      this.error(e3);
    });
  }
  next(e2) {
    this.forEachObserver((t2) => {
      t2.next(e2);
    });
  }
  error(e2) {
    this.forEachObserver((t2) => {
      t2.error(e2);
    }), this.close(e2);
  }
  complete() {
    this.forEachObserver((e2) => {
      e2.complete();
    }), this.close();
  }
  subscribe(e2, t2, r2) {
    let n2;
    if (void 0 === e2 && void 0 === t2 && void 0 === r2) throw new Error("Missing Observer.");
    n2 = (function implementsAnyMethods(e3, t3) {
      if ("object" != typeof e3 || null === e3) return false;
      for (const r3 of t3) if (r3 in e3 && "function" == typeof e3[r3]) return true;
      return false;
    })(e2, ["next", "error", "complete"]) ? e2 : { next: e2, error: t2, complete: r2 }, void 0 === n2.next && (n2.next = noop), void 0 === n2.error && (n2.error = noop), void 0 === n2.complete && (n2.complete = noop);
    const i2 = this.unsubscribeOne.bind(this, this.observers.length);
    return this.finalized && this.task.then(() => {
      try {
        this.finalError ? n2.error(this.finalError) : n2.complete();
      } catch (e3) {
      }
    }), this.observers.push(n2), i2;
  }
  unsubscribeOne(e2) {
    void 0 !== this.observers && void 0 !== this.observers[e2] && (delete this.observers[e2], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this));
  }
  forEachObserver(e2) {
    if (!this.finalized) for (let t2 = 0; t2 < this.observers.length; t2++) this.sendOne(t2, e2);
  }
  sendOne(e2, t2) {
    this.task.then(() => {
      if (void 0 !== this.observers && void 0 !== this.observers[e2]) try {
        t2(this.observers[e2]);
      } catch (e3) {
        "undefined" != typeof console && console.error && console.error(e3);
      }
    });
  }
  close(e2) {
    this.finalized || (this.finalized = true, void 0 !== e2 && (this.finalError = e2), this.task.then(() => {
      this.observers = void 0, this.onNoObservers = void 0;
    }));
  }
}
function noop() {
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
var d;
!(function(e2) {
  e2[e2.DEBUG = 0] = "DEBUG", e2[e2.VERBOSE = 1] = "VERBOSE", e2[e2.INFO = 2] = "INFO", e2[e2.WARN = 3] = "WARN", e2[e2.ERROR = 4] = "ERROR", e2[e2.SILENT = 5] = "SILENT";
})(d || (d = {}));
const l = { debug: d.DEBUG, verbose: d.VERBOSE, info: d.INFO, warn: d.WARN, error: d.ERROR, silent: d.SILENT }, h = d.INFO, p = { [d.DEBUG]: "log", [d.VERBOSE]: "log", [d.INFO]: "info", [d.WARN]: "warn", [d.ERROR]: "error" }, defaultLogHandler = (e2, t2, ...r2) => {
  if (t2 < e2.logLevel) return;
  const n2 = (/* @__PURE__ */ new Date()).toISOString(), i2 = p[t2];
  if (!i2) throw new Error(`Attempted to log a message with an invalid logType (value: ${t2})`);
  console[i2](`[${n2}]  ${e2.name}:`, ...r2);
};
class Component {
  constructor(e2, t2, r2) {
    this.name = e2, this.instanceFactory = t2, this.type = r2, this.multipleInstances = false, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null;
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
var f, m;
!(function(e2) {
  e2.LAZY = "LAZY", e2.EAGER = "EAGER", e2.EXPLICIT = "EXPLICIT";
})(f || (f = {})), (function(e2) {
  e2.PUBLIC = "PUBLIC", e2.PRIVATE = "PRIVATE", e2.VERSION = "VERSION";
})(m || (m = {}));
const g = { PHONE: "phone", TOTP: "totp" }, _ = { FACEBOOK: "facebook.com", GITHUB: "github.com", GOOGLE: "google.com", PASSWORD: "password", PHONE: "phone", TWITTER: "twitter.com" }, I = { EMAIL_LINK: "emailLink", EMAIL_PASSWORD: "password", FACEBOOK: "facebook.com", GITHUB: "github.com", GOOGLE: "google.com", PHONE: "phone", TWITTER: "twitter.com" }, v = { LINK: "link", REAUTHENTICATE: "reauthenticate", SIGN_IN: "signIn" }, E = { EMAIL_SIGNIN: "EMAIL_SIGNIN", PASSWORD_RESET: "PASSWORD_RESET", RECOVER_EMAIL: "RECOVER_EMAIL", REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION", VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL", VERIFY_EMAIL: "VERIFY_EMAIL" };
function _prodErrorMap() {
  return { "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK." };
}
const y = function _debugErrorMap() {
  return { "admin-restricted-operation": "This operation is restricted to administrators only.", "argument-error": "", "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.", "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.", "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.", "code-expired": "The SMS code has expired. Please re-send the verification code to try again.", "cordova-not-ready": "Cordova framework is not ready.", "cors-unsupported": "This browser is not supported.", "credential-already-in-use": "This credential is already associated with a different user account.", "custom-token-mismatch": "The custom token corresponds to a different audience.", "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.", "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.", "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.", "email-change-needs-verification": "Multi-factor users must always have a verified email.", "email-already-in-use": "The email address is already in use by another account.", "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.', "expired-action-code": "The action code has expired.", "cancelled-popup-request": "This operation has been cancelled due to another conflicting popup being opened.", "internal-error": "An internal AuthError has occurred.", "invalid-app-credential": "The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.", "invalid-app-id": "The mobile app identifier is not registered for the current project.", "invalid-user-token": "This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.", "invalid-auth-event": "An internal AuthError has occurred.", "invalid-verification-code": "The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.", "invalid-continue-uri": "The continue URL provided in the request is invalid.", "invalid-cordova-configuration": "The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.", "invalid-custom-token": "The custom token format is incorrect. Please check the documentation.", "invalid-dynamic-link-domain": "The provided dynamic link domain is not configured or authorized for the current project.", "invalid-email": "The email address is badly formatted.", "invalid-emulator-scheme": "Emulator URL must start with a valid scheme (http:// or https://).", "invalid-api-key": "Your API key is invalid, please check you have copied it correctly.", "invalid-cert-hash": "The SHA-1 certificate hash provided is invalid.", "invalid-credential": "The supplied auth credential is incorrect, malformed or has expired.", "invalid-message-payload": "The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.", "invalid-multi-factor-session": "The request does not contain a valid proof of first factor successful sign-in.", "invalid-oauth-provider": "EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.", "invalid-oauth-client-id": "The OAuth client ID provided is either invalid or does not match the specified API key.", "unauthorized-domain": "This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.", "invalid-action-code": "The action code is invalid. This can happen if the code is malformed, expired, or has already been used.", "wrong-password": "The password is invalid or the user does not have a password.", "invalid-persistence-type": "The specified persistence type is invalid. It can only be local, session or none.", "invalid-phone-number": "The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].", "invalid-provider-id": "The specified provider ID is invalid.", "invalid-recipient-email": "The email corresponding to this action failed to send as the provided recipient email address is invalid.", "invalid-sender": "The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.", "invalid-verification-id": "The verification ID used to create the phone auth credential is invalid.", "invalid-tenant-id": "The Auth instance's tenant ID is invalid.", "login-blocked": "Login blocked by user-provided method: {$originalMessage}", "missing-android-pkg-name": "An Android Package Name must be provided if the Android App is required to be installed.", "auth-domain-config-required": "Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.", "missing-app-credential": "The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.", "missing-verification-code": "The phone auth credential was created with an empty SMS verification code.", "missing-continue-uri": "A continue URL must be provided in the request.", "missing-iframe-start": "An internal AuthError has occurred.", "missing-ios-bundle-id": "An iOS Bundle ID must be provided if an App Store ID is provided.", "missing-or-invalid-nonce": "The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.", "missing-password": "A non-empty password must be provided", "missing-multi-factor-info": "No second factor identifier is provided.", "missing-multi-factor-session": "The request is missing proof of first factor successful sign-in.", "missing-phone-number": "To send verification codes, provide a phone number for the recipient.", "missing-verification-id": "The phone auth credential was created with an empty verification ID.", "app-deleted": "This instance of FirebaseApp has been deleted.", "multi-factor-info-not-found": "The user does not have a second factor matching the identifier provided.", "multi-factor-auth-required": "Proof of ownership of a second factor is required to complete sign-in.", "account-exists-with-different-credential": "An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.", "network-request-failed": "A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.", "no-auth-event": "An internal AuthError has occurred.", "no-such-provider": "User was not linked to an account with the given provider.", "null-user": "A null user object was provided as the argument for an operation which requires a non-null user object.", "operation-not-allowed": "The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.", "operation-not-supported-in-this-environment": 'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.', "popup-blocked": "Unable to establish a connection with the popup. It may have been blocked by the browser.", "popup-closed-by-user": "The popup has been closed by the user before finalizing the operation.", "provider-already-linked": "User can only be linked to one identity for the given provider.", "quota-exceeded": "The project's quota for this operation has been exceeded.", "redirect-cancelled-by-user": "The redirect operation has been cancelled by the user before finalizing.", "redirect-operation-pending": "A redirect sign-in operation is already pending.", "rejected-credential": "The request contains malformed or mismatching credentials.", "second-factor-already-in-use": "The second factor is already enrolled on this account.", "maximum-second-factor-count-exceeded": "The maximum allowed number of second factors on a user has been exceeded.", "tenant-id-mismatch": "The provided tenant ID does not match the Auth instance's tenant ID", timeout: "The operation has timed out.", "user-token-expired": "The user's credential is no longer valid. The user must sign in again.", "too-many-requests": "We have blocked all requests from this device due to unusual activity. Try again later.", "unauthorized-continue-uri": "The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.", "unsupported-first-factor": "Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.", "unsupported-persistence-type": "The current environment does not support the specified persistence type.", "unsupported-tenant-operation": "This operation is not supported in a multi-tenant context.", "unverified-email": "The operation requires a verified email.", "user-cancelled": "The user did not grant your application the permissions it requested.", "user-not-found": "There is no user record corresponding to this identifier. The user may have been deleted.", "user-disabled": "The user account has been disabled by an administrator.", "user-mismatch": "The supplied credentials do not correspond to the previously signed in user.", "user-signed-out": "", "weak-password": "The password must be 6 characters long or more.", "web-storage-unsupported": "This browser is not supported or 3rd party cookies and data may be disabled.", "already-initialized": "initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.", "missing-recaptcha-token": "The reCAPTCHA token is missing when sending request to the backend.", "invalid-recaptcha-token": "The reCAPTCHA token is invalid when sending request to the backend.", "invalid-recaptcha-action": "The reCAPTCHA action is invalid when sending request to the backend.", "recaptcha-not-enabled": "reCAPTCHA Enterprise integration is not enabled for this project.", "missing-client-type": "The reCAPTCHA client type is missing when sending request to the backend.", "missing-recaptcha-version": "The reCAPTCHA version is missing when sending request to the backend.", "invalid-req-type": "Invalid request parameters.", "invalid-recaptcha-version": "The reCAPTCHA version is invalid when sending request to the backend.", "unsupported-password-policy-schema-version": "The password policy received from the backend uses a schema version that is not supported by this version of the Firebase SDK.", "password-does-not-meet-requirements": "The password does not meet the requirements.", "invalid-hosting-link-domain": "The provided Hosting link domain is not configured in Firebase Hosting or is not owned by the current project. This cannot be a default Hosting domain (`web.app` or `firebaseapp.com`)." };
}, A = _prodErrorMap, T = new ErrorFactory("auth", "Firebase", { "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK." }), w = { ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation", ARGUMENT_ERROR: "auth/argument-error", APP_NOT_AUTHORIZED: "auth/app-not-authorized", APP_NOT_INSTALLED: "auth/app-not-installed", CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed", CODE_EXPIRED: "auth/code-expired", CORDOVA_NOT_READY: "auth/cordova-not-ready", CORS_UNSUPPORTED: "auth/cors-unsupported", CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use", CREDENTIAL_MISMATCH: "auth/custom-token-mismatch", CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login", DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth", DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated", EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification", EMAIL_EXISTS: "auth/email-already-in-use", EMULATOR_CONFIG_FAILED: "auth/emulator-config-failed", EXPIRED_OOB_CODE: "auth/expired-action-code", EXPIRED_POPUP_REQUEST: "auth/cancelled-popup-request", INTERNAL_ERROR: "auth/internal-error", INVALID_API_KEY: "auth/invalid-api-key", INVALID_APP_CREDENTIAL: "auth/invalid-app-credential", INVALID_APP_ID: "auth/invalid-app-id", INVALID_AUTH: "auth/invalid-user-token", INVALID_AUTH_EVENT: "auth/invalid-auth-event", INVALID_CERT_HASH: "auth/invalid-cert-hash", INVALID_CODE: "auth/invalid-verification-code", INVALID_CONTINUE_URI: "auth/invalid-continue-uri", INVALID_CORDOVA_CONFIGURATION: "auth/invalid-cordova-configuration", INVALID_CUSTOM_TOKEN: "auth/invalid-custom-token", INVALID_DYNAMIC_LINK_DOMAIN: "auth/invalid-dynamic-link-domain", INVALID_EMAIL: "auth/invalid-email", INVALID_EMULATOR_SCHEME: "auth/invalid-emulator-scheme", INVALID_IDP_RESPONSE: "auth/invalid-credential", INVALID_LOGIN_CREDENTIALS: "auth/invalid-credential", INVALID_MESSAGE_PAYLOAD: "auth/invalid-message-payload", INVALID_MFA_SESSION: "auth/invalid-multi-factor-session", INVALID_OAUTH_CLIENT_ID: "auth/invalid-oauth-client-id", INVALID_OAUTH_PROVIDER: "auth/invalid-oauth-provider", INVALID_OOB_CODE: "auth/invalid-action-code", INVALID_ORIGIN: "auth/unauthorized-domain", INVALID_PASSWORD: "auth/wrong-password", INVALID_PERSISTENCE: "auth/invalid-persistence-type", INVALID_PHONE_NUMBER: "auth/invalid-phone-number", INVALID_PROVIDER_ID: "auth/invalid-provider-id", INVALID_RECIPIENT_EMAIL: "auth/invalid-recipient-email", INVALID_SENDER: "auth/invalid-sender", INVALID_SESSION_INFO: "auth/invalid-verification-id", INVALID_TENANT_ID: "auth/invalid-tenant-id", MFA_INFO_NOT_FOUND: "auth/multi-factor-info-not-found", MFA_REQUIRED: "auth/multi-factor-auth-required", MISSING_ANDROID_PACKAGE_NAME: "auth/missing-android-pkg-name", MISSING_APP_CREDENTIAL: "auth/missing-app-credential", MISSING_AUTH_DOMAIN: "auth/auth-domain-config-required", MISSING_CODE: "auth/missing-verification-code", MISSING_CONTINUE_URI: "auth/missing-continue-uri", MISSING_IFRAME_START: "auth/missing-iframe-start", MISSING_IOS_BUNDLE_ID: "auth/missing-ios-bundle-id", MISSING_OR_INVALID_NONCE: "auth/missing-or-invalid-nonce", MISSING_MFA_INFO: "auth/missing-multi-factor-info", MISSING_MFA_SESSION: "auth/missing-multi-factor-session", MISSING_PHONE_NUMBER: "auth/missing-phone-number", MISSING_PASSWORD: "auth/missing-password", MISSING_SESSION_INFO: "auth/missing-verification-id", MODULE_DESTROYED: "auth/app-deleted", NEED_CONFIRMATION: "auth/account-exists-with-different-credential", NETWORK_REQUEST_FAILED: "auth/network-request-failed", NULL_USER: "auth/null-user", NO_AUTH_EVENT: "auth/no-auth-event", NO_SUCH_PROVIDER: "auth/no-such-provider", OPERATION_NOT_ALLOWED: "auth/operation-not-allowed", OPERATION_NOT_SUPPORTED: "auth/operation-not-supported-in-this-environment", POPUP_BLOCKED: "auth/popup-blocked", POPUP_CLOSED_BY_USER: "auth/popup-closed-by-user", PROVIDER_ALREADY_LINKED: "auth/provider-already-linked", QUOTA_EXCEEDED: "auth/quota-exceeded", REDIRECT_CANCELLED_BY_USER: "auth/redirect-cancelled-by-user", REDIRECT_OPERATION_PENDING: "auth/redirect-operation-pending", REJECTED_CREDENTIAL: "auth/rejected-credential", SECOND_FACTOR_ALREADY_ENROLLED: "auth/second-factor-already-in-use", SECOND_FACTOR_LIMIT_EXCEEDED: "auth/maximum-second-factor-count-exceeded", TENANT_ID_MISMATCH: "auth/tenant-id-mismatch", TIMEOUT: "auth/timeout", TOKEN_EXPIRED: "auth/user-token-expired", TOO_MANY_ATTEMPTS_TRY_LATER: "auth/too-many-requests", UNAUTHORIZED_DOMAIN: "auth/unauthorized-continue-uri", UNSUPPORTED_FIRST_FACTOR: "auth/unsupported-first-factor", UNSUPPORTED_PERSISTENCE: "auth/unsupported-persistence-type", UNSUPPORTED_TENANT_OPERATION: "auth/unsupported-tenant-operation", UNVERIFIED_EMAIL: "auth/unverified-email", USER_CANCELLED: "auth/user-cancelled", USER_DELETED: "auth/user-not-found", USER_DISABLED: "auth/user-disabled", USER_MISMATCH: "auth/user-mismatch", USER_SIGNED_OUT: "auth/user-signed-out", WEAK_PASSWORD: "auth/weak-password", WEB_STORAGE_UNSUPPORTED: "auth/web-storage-unsupported", ALREADY_INITIALIZED: "auth/already-initialized", RECAPTCHA_NOT_ENABLED: "auth/recaptcha-not-enabled", MISSING_RECAPTCHA_TOKEN: "auth/missing-recaptcha-token", INVALID_RECAPTCHA_TOKEN: "auth/invalid-recaptcha-token", INVALID_RECAPTCHA_ACTION: "auth/invalid-recaptcha-action", MISSING_CLIENT_TYPE: "auth/missing-client-type", MISSING_RECAPTCHA_VERSION: "auth/missing-recaptcha-version", INVALID_RECAPTCHA_VERSION: "auth/invalid-recaptcha-version", INVALID_REQ_TYPE: "auth/invalid-req-type", INVALID_HOSTING_LINK_DOMAIN: "auth/invalid-hosting-link-domain" }, P = new class Logger {
  constructor(e2) {
    this.name = e2, this._logLevel = h, this._logHandler = defaultLogHandler, this._userLogHandler = null;
  }
  get logLevel() {
    return this._logLevel;
  }
  set logLevel(e2) {
    if (!(e2 in d)) throw new TypeError(`Invalid value "${e2}" assigned to \`logLevel\``);
    this._logLevel = e2;
  }
  setLogLevel(e2) {
    this._logLevel = "string" == typeof e2 ? l[e2] : e2;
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
    this._userLogHandler && this._userLogHandler(this, d.DEBUG, ...e2), this._logHandler(this, d.DEBUG, ...e2);
  }
  log(...e2) {
    this._userLogHandler && this._userLogHandler(this, d.VERBOSE, ...e2), this._logHandler(this, d.VERBOSE, ...e2);
  }
  info(...e2) {
    this._userLogHandler && this._userLogHandler(this, d.INFO, ...e2), this._logHandler(this, d.INFO, ...e2);
  }
  warn(...e2) {
    this._userLogHandler && this._userLogHandler(this, d.WARN, ...e2), this._logHandler(this, d.WARN, ...e2);
  }
  error(...e2) {
    this._userLogHandler && this._userLogHandler(this, d.ERROR, ...e2), this._logHandler(this, d.ERROR, ...e2);
  }
}("@firebase/auth");
function _logWarn(e2, ...t2) {
  P.logLevel <= d.WARN && P.warn(`Auth (${r}): ${e2}`, ...t2);
}
function _logError(e2, ...t2) {
  P.logLevel <= d.ERROR && P.error(`Auth (${r}): ${e2}`, ...t2);
}
function _fail(e2, ...t2) {
  throw createErrorInternal(e2, ...t2);
}
function _createError(e2, ...t2) {
  return createErrorInternal(e2, ...t2);
}
function _errorWithCustomMessage(e2, t2, r2) {
  const n2 = { ...A(), [t2]: r2 };
  return new ErrorFactory("auth", "Firebase", n2).create(t2, { appName: e2.name });
}
function _serverAppCurrentUserOperationNotSupportedError(e2) {
  return _errorWithCustomMessage(e2, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp");
}
function _assertInstanceOf(e2, t2, r2) {
  if (!(t2 instanceof r2)) throw r2.name !== t2.constructor.name && _fail(e2, "argument-error"), _errorWithCustomMessage(e2, "argument-error", `Type of ${t2.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`);
}
function createErrorInternal(e2, ...t2) {
  if ("string" != typeof e2) {
    const r2 = t2[0], n2 = [...t2.slice(1)];
    return n2[0] && (n2[0].appName = e2.name), e2._errorFactory.create(r2, ...n2);
  }
  return T.create(e2, ...t2);
}
function _assert(e2, t2, ...r2) {
  if (!e2) throw createErrorInternal(t2, ...r2);
}
function debugFail(e2) {
  const t2 = "INTERNAL ASSERTION FAILED: " + e2;
  throw _logError(t2), new Error(t2);
}
function debugAssert(e2, t2) {
  e2 || debugFail(t2);
}
function _getCurrentUrl() {
  var _a;
  return "undefined" != typeof self && ((_a = self.location) == null ? void 0 : _a.href) || "";
}
function _isHttpOrHttps() {
  return "http:" === _getCurrentScheme() || "https:" === _getCurrentScheme();
}
function _getCurrentScheme() {
  var _a;
  return "undefined" != typeof self && ((_a = self.location) == null ? void 0 : _a.protocol) || null;
}
function _isOnline() {
  return !("undefined" != typeof navigator && navigator && "onLine" in navigator && "boolean" == typeof navigator.onLine && (_isHttpOrHttps() || (function isBrowserExtension() {
    const e2 = "object" == typeof chrome ? chrome.runtime : "object" == typeof browser ? browser.runtime : void 0;
    return "object" == typeof e2 && void 0 !== e2.id;
  })() || "connection" in navigator)) || navigator.onLine;
}
class Delay {
  constructor(e2, t2) {
    this.shortDelay = e2, this.longDelay = t2, debugAssert(t2 > e2, "Short delay should be less than long delay!"), this.isMobile = (function isMobileCordova() {
      return "undefined" != typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(getUA());
    })() || (function isReactNative() {
      return "object" == typeof navigator && "ReactNative" === navigator.product;
    })();
  }
  get() {
    return _isOnline() ? this.isMobile ? this.longDelay : this.shortDelay : Math.min(5e3, this.shortDelay);
  }
}
function _emulatorUrl(e2, t2) {
  debugAssert(e2.emulator, "Emulator should always be set here");
  const { url: r2 } = e2.emulator;
  return t2 ? `${r2}${t2.startsWith("/") ? t2.slice(1) : t2}` : r2;
}
class FetchProvider {
  static initialize(e2, t2, r2) {
    this.fetchImpl = e2, t2 && (this.headersImpl = t2), r2 && (this.responseImpl = r2);
  }
  static fetch() {
    return this.fetchImpl ? this.fetchImpl : "undefined" != typeof self && "fetch" in self ? self.fetch : "undefined" != typeof globalThis && globalThis.fetch ? globalThis.fetch : "undefined" != typeof fetch ? fetch : void debugFail("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
  static headers() {
    return this.headersImpl ? this.headersImpl : "undefined" != typeof self && "Headers" in self ? self.Headers : "undefined" != typeof globalThis && globalThis.Headers ? globalThis.Headers : "undefined" != typeof Headers ? Headers : void debugFail("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
  static response() {
    return this.responseImpl ? this.responseImpl : "undefined" != typeof self && "Response" in self ? self.Response : "undefined" != typeof globalThis && globalThis.Response ? globalThis.Response : "undefined" != typeof Response ? Response : void debugFail("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
}
const S = { CREDENTIAL_MISMATCH: "custom-token-mismatch", MISSING_CUSTOM_TOKEN: "internal-error", INVALID_IDENTIFIER: "invalid-email", MISSING_CONTINUE_URI: "internal-error", INVALID_PASSWORD: "wrong-password", MISSING_PASSWORD: "missing-password", INVALID_LOGIN_CREDENTIALS: "invalid-credential", EMAIL_EXISTS: "email-already-in-use", PASSWORD_LOGIN_DISABLED: "operation-not-allowed", INVALID_IDP_RESPONSE: "invalid-credential", INVALID_PENDING_TOKEN: "invalid-credential", FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use", MISSING_REQ_TYPE: "internal-error", EMAIL_NOT_FOUND: "user-not-found", RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests", EXPIRED_OOB_CODE: "expired-action-code", INVALID_OOB_CODE: "invalid-action-code", MISSING_OOB_CODE: "internal-error", CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login", INVALID_ID_TOKEN: "invalid-user-token", TOKEN_EXPIRED: "user-token-expired", USER_NOT_FOUND: "user-token-expired", TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests", PASSWORD_DOES_NOT_MEET_REQUIREMENTS: "password-does-not-meet-requirements", INVALID_CODE: "invalid-verification-code", INVALID_SESSION_INFO: "invalid-verification-id", INVALID_TEMPORARY_PROOF: "invalid-credential", MISSING_SESSION_INFO: "missing-verification-id", SESSION_EXPIRED: "code-expired", MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name", UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri", INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id", ADMIN_ONLY_OPERATION: "admin-restricted-operation", INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session", MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found", MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info", MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session", SECOND_FACTOR_EXISTS: "second-factor-already-in-use", SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded", BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error", RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled", MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token", INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token", INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action", MISSING_CLIENT_TYPE: "missing-client-type", MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version", INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version", INVALID_REQ_TYPE: "invalid-req-type" }, R = ["/v1/accounts:signInWithCustomToken", "/v1/accounts:signInWithEmailLink", "/v1/accounts:signInWithIdp", "/v1/accounts:signInWithPassword", "/v1/accounts:signInWithPhoneNumber", "/v1/token"], C = new Delay(3e4, 6e4), k = /* @__PURE__ */ new WeakMap();
function _addTidIfNecessary(e2, t2) {
  return e2.tenantId && !t2.tenantId ? { ...t2, tenantId: e2.tenantId } : t2;
}
async function _performApiRequest(e2, t2, r2, n2, i2 = {}) {
  return _performFetchWithErrorHandling(e2, i2, async () => {
    let i3 = {}, s2 = {};
    n2 && ("GET" === t2 ? s2 = n2 : i3 = { body: JSON.stringify(n2) });
    const o2 = querystring({ ...s2, key: e2.config.apiKey }).slice(1), a2 = await e2._getAdditionalHeaders();
    a2["Content-Type"] = "application/json", e2.languageCode && (a2["X-Firebase-Locale"] = e2.languageCode);
    const c2 = { method: t2, headers: a2, ...i3 };
    return (function isCloudflareWorker() {
      return "undefined" != typeof navigator && "Cloudflare-Workers" === navigator.userAgent;
    })() || (c2.referrerPolicy = "strict-origin-when-cross-origin"), e2.emulatorConfig && isCloudWorkstation(e2.emulatorConfig.host) && (c2.credentials = "include"), FetchProvider.fetch()(await _getFinalTarget(e2, e2.config.apiHost, r2, o2), c2);
  });
}
async function _performFetchWithErrorHandling(e2, t2, r2) {
  e2._canInitEmulator = false;
  const n2 = { ...S, ...t2 };
  try {
    const t3 = new NetworkTimeout(e2), i2 = await Promise.race([r2(), t3.promise]);
    t3.clearNetworkTimeout();
    const s2 = await i2.json();
    if ("needConfirmation" in s2) throw _makeTaggedError(e2, "account-exists-with-different-credential", s2);
    if (i2.ok && !("errorMessage" in s2)) return s2;
    {
      const t4 = i2.ok ? s2.errorMessage : s2.error.message, [r3, o2] = t4.split(" : ");
      let a2;
      if ("FEDERATED_USER_ID_ALREADY_LINKED" === r3) a2 = _makeTaggedError(e2, "credential-already-in-use", s2);
      else if ("EMAIL_EXISTS" === r3) a2 = _makeTaggedError(e2, "email-already-in-use", s2);
      else if ("USER_DISABLED" === r3) a2 = _makeTaggedError(e2, "user-disabled", s2);
      else {
        const t5 = n2[r3] || r3.toLowerCase().replace(/[_\s]+/g, "-");
        a2 = o2 ? _errorWithCustomMessage(e2, t5, o2) : _createError(e2, t5);
      }
      throw i2.ok || k.set(a2, i2.status), a2;
    }
  } catch (t3) {
    if (t3 instanceof FirebaseError) throw t3;
    _fail(e2, "network-request-failed", { message: String(t3) });
  }
}
async function _performSignInRequest(e2, t2, r2, n2, i2 = {}) {
  const s2 = await _performApiRequest(e2, t2, r2, n2, i2);
  return "mfaPendingCredential" in s2 && _fail(e2, "multi-factor-auth-required", { _serverResponse: s2 }), s2;
}
async function _getFinalTarget(e2, t2, r2, n2) {
  const i2 = `${t2}${r2}?${n2}`, s2 = e2, o2 = s2.config.emulator ? _emulatorUrl(e2.config, i2) : `${e2.config.apiScheme}://${i2}`;
  if (R.includes(r2) && (await s2._persistenceManagerAvailable, "COOKIE" === s2._getPersistenceType())) {
    return s2._getPersistence()._getFinalTarget(o2).toString();
  }
  return o2;
}
function _parseEnforcementState(e2) {
  switch (e2) {
    case "ENFORCE":
      return "ENFORCE";
    case "AUDIT":
      return "AUDIT";
    case "OFF":
      return "OFF";
    default:
      return "ENFORCEMENT_STATE_UNSPECIFIED";
  }
}
class NetworkTimeout {
  clearNetworkTimeout() {
    clearTimeout(this.timer);
  }
  constructor(e2) {
    this.auth = e2, this.timer = null, this.promise = new Promise((e3, t2) => {
      this.timer = setTimeout(() => t2(_createError(this.auth, "network-request-failed")), C.get());
    });
  }
}
function _makeTaggedError(e2, t2, r2) {
  const n2 = { appName: e2.name };
  r2.email && (n2.email = r2.email), r2.phoneNumber && (n2.phoneNumber = r2.phoneNumber);
  const i2 = _createError(e2, t2, n2);
  return i2.customData._tokenResponse = r2, i2;
}
function isV2(e2) {
  return void 0 !== e2 && void 0 !== e2.getResponse;
}
function isEnterprise(e2) {
  return void 0 !== e2 && void 0 !== e2.enterprise;
}
class RecaptchaConfig {
  constructor(e2) {
    if (this.siteKey = "", this.recaptchaEnforcementState = [], void 0 === e2.recaptchaKey) throw new Error("recaptchaKey undefined");
    this.siteKey = e2.recaptchaKey.split("/")[3], this.recaptchaEnforcementState = e2.recaptchaEnforcementState;
  }
  getProviderEnforcementState(e2) {
    if (!this.recaptchaEnforcementState || 0 === this.recaptchaEnforcementState.length) return null;
    for (const t2 of this.recaptchaEnforcementState) if (t2.provider && t2.provider === e2) return _parseEnforcementState(t2.enforcementState);
    return null;
  }
  isProviderEnabled(e2) {
    return "ENFORCE" === this.getProviderEnforcementState(e2) || "AUDIT" === this.getProviderEnforcementState(e2);
  }
  isAnyProviderEnabled() {
    return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER") || this.isProviderEnabled("PHONE_PROVIDER");
  }
}
async function getRecaptchaConfig(e2, t2) {
  return _performApiRequest(e2, "GET", "/v2/recaptchaConfig", _addTidIfNecessary(e2, t2));
}
async function getAccountInfo(e2, t2) {
  return _performApiRequest(e2, "POST", "/v1/accounts:lookup", t2);
}
function utcTimestampToDateString(e2) {
  if (e2) try {
    const t2 = new Date(Number(e2));
    if (!isNaN(t2.getTime())) return t2.toUTCString();
  } catch (e3) {
  }
}
function getIdToken(e2, t2 = false) {
  return getModularInstance(e2).getIdToken(t2);
}
async function getIdTokenResult(e2, t2 = false) {
  const r2 = getModularInstance(e2), n2 = await r2.getIdToken(t2), i2 = _parseToken(n2);
  _assert(i2 && i2.exp && i2.auth_time && i2.iat, r2.auth, "internal-error");
  const s2 = "object" == typeof i2.firebase ? i2.firebase : void 0, o2 = s2 == null ? void 0 : s2.sign_in_provider;
  return { claims: i2, token: n2, authTime: utcTimestampToDateString(secondsStringToMilliseconds(i2.auth_time)), issuedAtTime: utcTimestampToDateString(secondsStringToMilliseconds(i2.iat)), expirationTime: utcTimestampToDateString(secondsStringToMilliseconds(i2.exp)), signInProvider: o2 || null, signInSecondFactor: (s2 == null ? void 0 : s2.sign_in_second_factor) || null };
}
function secondsStringToMilliseconds(e2) {
  return 1e3 * Number(e2);
}
function _parseToken(e2) {
  const [t2, r2, n2] = e2.split(".");
  if (void 0 === t2 || void 0 === r2 || void 0 === n2) return _logError("JWT malformed, contained fewer than 3 sections"), null;
  try {
    const e3 = base64Decode(r2);
    return e3 ? JSON.parse(e3) : (_logError("Failed to decode base64 JWT payload"), null);
  } catch (e3) {
    return _logError("Caught error parsing JWT payload as JSON", e3 == null ? void 0 : e3.toString()), null;
  }
}
function _tokenExpiresIn(e2) {
  const t2 = _parseToken(e2);
  return _assert(t2, "internal-error"), _assert(void 0 !== t2.exp, "internal-error"), _assert(void 0 !== t2.iat, "internal-error"), Number(t2.exp) - Number(t2.iat);
}
async function _logoutIfInvalidated(e2, t2, r2 = false) {
  if (r2) return t2;
  try {
    return await t2;
  } catch (t3) {
    throw _isUserInvalidated(t3) && e2.auth.currentUser === e2 && await e2.auth.signOut(), t3;
  }
}
function _isUserInvalidated(e2) {
  return e2 instanceof FirebaseError && ("auth/user-disabled" === e2.code || "auth/user-token-expired" === e2.code);
}
class ProactiveRefresh {
  constructor(e2) {
    this.user = e2, this.isRunning = false, this.timerId = null, this.errorBackoff = 3e4, this.runId = 0;
  }
  _start() {
    this.isRunning || (this.isRunning = true, this.runId++, this.schedule(this.runId));
  }
  _stop() {
    this.isRunning && (this.isRunning = false, this.runId++, null !== this.timerId && (clearTimeout(this.timerId), this.timerId = null));
  }
  getInterval(e2) {
    var _a;
    if (e2) {
      const e3 = this.errorBackoff;
      return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), e3;
    }
    {
      this.errorBackoff = 3e4;
      const e3 = ((_a = this.user.stsTokenManager.expirationTime) != null ? _a : 0) - Date.now() - 3e5;
      return Math.max(0, e3);
    }
  }
  schedule(e2, t2 = false) {
    if (!this.isRunning || e2 !== this.runId) return;
    null !== this.timerId && (clearTimeout(this.timerId), this.timerId = null);
    const r2 = this.getInterval(t2);
    this.timerId = setTimeout(async () => {
      this.timerId = null, await this.iteration(e2);
    }, r2);
  }
  isRetryableError(e2) {
    if (_isUserInvalidated(e2)) return false;
    const t2 = e2 == null ? void 0 : e2.code;
    if ("auth/network-request-failed" === t2 || "auth/too-many-requests" === t2 || "auth/quota-exceeded" === t2 || "auth/try-again-later" === t2) return true;
    const r2 = (function _getHttpStatus(e3) {
      return e3 instanceof FirebaseError ? k.get(e3) : void 0;
    })(e2);
    return void 0 !== r2 && (429 === r2 || r2 >= 500 && r2 < 600);
  }
  async iteration(e2) {
    if (this.isRunning && e2 === this.runId) {
      try {
        await this.user.getIdToken(true);
      } catch (t2) {
        if (!this.isRunning || e2 !== this.runId) return;
        return void (this.isRetryableError(t2) ? this.schedule(e2, true) : this._stop());
      }
      this.schedule(e2);
    }
  }
}
class UserMetadata {
  constructor(e2, t2) {
    this.createdAt = e2, this.lastLoginAt = t2, this._initializeTime();
  }
  _initializeTime() {
    this.lastSignInTime = utcTimestampToDateString(this.lastLoginAt), this.creationTime = utcTimestampToDateString(this.createdAt);
  }
  _copy(e2) {
    this.createdAt = e2.createdAt, this.lastLoginAt = e2.lastLoginAt, this._initializeTime();
  }
  toJSON() {
    return { createdAt: this.createdAt, lastLoginAt: this.lastLoginAt };
  }
}
async function _reloadWithoutSaving(e2) {
  var _a;
  const t2 = e2.auth, r2 = await e2.getIdToken(), n2 = await _logoutIfInvalidated(e2, getAccountInfo(t2, { idToken: r2 }));
  _assert(n2 == null ? void 0 : n2.users.length, t2, "internal-error");
  const i2 = n2.users[0];
  e2._notifyReloadListener(i2);
  const s2 = ((_a = i2.providerUserInfo) == null ? void 0 : _a.length) ? extractProviderData(i2.providerUserInfo) : [], o2 = (function mergeProviderData(e3, t3) {
    return [...e3.filter((e4) => !t3.some((t4) => t4.providerId === e4.providerId)), ...t3];
  })(e2.providerData, s2), a2 = e2.isAnonymous, c2 = !(e2.email && i2.passwordHash || (o2 == null ? void 0 : o2.length)), u2 = !!a2 && c2, d2 = { uid: i2.localId, displayName: i2.displayName || null, photoURL: i2.photoUrl || null, email: i2.email || null, emailVerified: i2.emailVerified || false, phoneNumber: i2.phoneNumber || null, tenantId: i2.tenantId || null, providerData: o2, metadata: new UserMetadata(i2.createdAt, i2.lastLoginAt), isAnonymous: u2 };
  Object.assign(e2, d2);
}
async function reload(e2) {
  const t2 = getModularInstance(e2);
  await _reloadWithoutSaving(t2), await t2.auth._persistUserIfCurrent(t2), t2.auth._notifyListenersIfCurrent(t2);
}
function extractProviderData(e2) {
  return e2.map(({ providerId: e3, ...t2 }) => ({ providerId: e3, uid: t2.rawId || "", displayName: t2.displayName || null, email: t2.email || null, phoneNumber: t2.phoneNumber || null, photoURL: t2.photoUrl || null }));
}
class StsTokenManager {
  constructor() {
    this.refreshToken = null, this.accessToken = null, this.expirationTime = null;
  }
  get isExpired() {
    return !this.expirationTime || Date.now() > this.expirationTime - 3e5;
  }
  updateFromServerResponse(e2) {
    _assert(e2.idToken, "internal-error"), _assert(void 0 !== e2.idToken, "internal-error"), _assert(void 0 !== e2.refreshToken, "internal-error");
    const t2 = "expiresIn" in e2 && void 0 !== e2.expiresIn ? Number(e2.expiresIn) : _tokenExpiresIn(e2.idToken);
    this.updateTokensAndExpiration(e2.idToken, e2.refreshToken, t2);
  }
  updateFromIdToken(e2) {
    _assert(0 !== e2.length, "internal-error");
    const t2 = _tokenExpiresIn(e2);
    this.updateTokensAndExpiration(e2, null, t2);
  }
  async getToken(e2, t2 = false) {
    return t2 || !this.accessToken || this.isExpired ? (_assert(this.refreshToken, e2, "user-token-expired"), this.refreshToken ? (await this.refresh(e2, this.refreshToken), this.accessToken) : null) : this.accessToken;
  }
  clearRefreshToken() {
    this.refreshToken = null;
  }
  async refresh(e2, t2) {
    const { accessToken: r2, refreshToken: n2, expiresIn: i2 } = await (async function requestStsToken(e3, t3) {
      const r3 = await _performFetchWithErrorHandling(e3, {}, async () => {
        const r4 = querystring({ grant_type: "refresh_token", refresh_token: t3 }).slice(1), { tokenApiHost: n3, apiKey: i3 } = e3.config, s2 = await _getFinalTarget(e3, n3, "/v1/token", `key=${i3}`), o2 = await e3._getAdditionalHeaders();
        o2["Content-Type"] = "application/x-www-form-urlencoded";
        const a2 = { method: "POST", headers: o2, body: r4 };
        return e3.emulatorConfig && isCloudWorkstation(e3.emulatorConfig.host) && (a2.credentials = "include"), FetchProvider.fetch()(s2, a2);
      });
      return { accessToken: r3.access_token, expiresIn: r3.expires_in, refreshToken: r3.refresh_token };
    })(e2, t2);
    this.updateTokensAndExpiration(r2, n2, Number(i2));
  }
  updateTokensAndExpiration(e2, t2, r2) {
    this.refreshToken = t2 || null, this.accessToken = e2 || null, this.expirationTime = Date.now() + 1e3 * r2;
  }
  static fromJSON(e2, t2) {
    const { refreshToken: r2, accessToken: n2, expirationTime: i2 } = t2, s2 = new StsTokenManager();
    return r2 && (_assert("string" == typeof r2, "internal-error", { appName: e2 }), s2.refreshToken = r2), n2 && (_assert("string" == typeof n2, "internal-error", { appName: e2 }), s2.accessToken = n2), i2 && (_assert("number" == typeof i2, "internal-error", { appName: e2 }), s2.expirationTime = i2), s2;
  }
  toJSON() {
    return { refreshToken: this.refreshToken, accessToken: this.accessToken, expirationTime: this.expirationTime };
  }
  _assign(e2) {
    this.accessToken = e2.accessToken, this.refreshToken = e2.refreshToken, this.expirationTime = e2.expirationTime;
  }
  _clone() {
    return Object.assign(new StsTokenManager(), this.toJSON());
  }
  _performRefresh() {
    return debugFail("not implemented");
  }
}
function assertStringOrUndefined(e2, t2) {
  _assert("string" == typeof e2 || void 0 === e2, "internal-error", { appName: t2 });
}
class UserImpl {
  constructor({ uid: e2, auth: t2, stsTokenManager: r2, ...n2 }) {
    this.providerId = "firebase", this.proactiveRefresh = new ProactiveRefresh(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = e2, this.auth = t2, this.stsTokenManager = r2, this.accessToken = r2.accessToken, this.displayName = n2.displayName || null, this.email = n2.email || null, this.emailVerified = n2.emailVerified || false, this.phoneNumber = n2.phoneNumber || null, this.photoURL = n2.photoURL || null, this.isAnonymous = n2.isAnonymous || false, this.tenantId = n2.tenantId || null, this.providerData = n2.providerData ? [...n2.providerData] : [], this.metadata = new UserMetadata(n2.createdAt || void 0, n2.lastLoginAt || void 0);
  }
  async getIdToken(e2) {
    const t2 = await _logoutIfInvalidated(this, this.stsTokenManager.getToken(this.auth, e2));
    if (_assert(t2, this.auth, "internal-error"), this.accessToken !== t2) {
      this.accessToken = t2;
      try {
        await this.auth._persistUserIfCurrent(this);
      } catch (e3) {
        _logWarn(`Failed to persist refreshed token: ${e3}`);
      }
      this.auth._notifyListenersIfCurrent(this);
    }
    return t2;
  }
  getIdTokenResult(e2) {
    return getIdTokenResult(this, e2);
  }
  reload() {
    return reload(this);
  }
  _assign(e2) {
    this !== e2 && (_assert(this.uid === e2.uid, this.auth, "internal-error"), this.displayName = e2.displayName, this.photoURL = e2.photoURL, this.email = e2.email, this.emailVerified = e2.emailVerified, this.phoneNumber = e2.phoneNumber, this.isAnonymous = e2.isAnonymous, this.tenantId = e2.tenantId, this.providerData = e2.providerData.map((e3) => ({ ...e3 })), this.metadata._copy(e2.metadata), this.stsTokenManager._assign(e2.stsTokenManager), this.accessToken = this.stsTokenManager.accessToken);
  }
  _clone(e2) {
    const t2 = new UserImpl({ ...this, auth: e2, stsTokenManager: this.stsTokenManager._clone() });
    return t2.metadata._copy(this.metadata), t2;
  }
  _onReload(e2) {
    _assert(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = e2, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null);
  }
  _notifyReloadListener(e2) {
    this.reloadListener ? this.reloadListener(e2) : this.reloadUserInfo = e2;
  }
  _startProactiveRefresh() {
    this.proactiveRefresh._start();
  }
  _stopProactiveRefresh() {
    this.proactiveRefresh._stop();
  }
  async _updateTokensIfNecessary(e2, t2 = false) {
    let r2 = false;
    e2.idToken && e2.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(e2), r2 = true), t2 && await _reloadWithoutSaving(this), await this.auth._persistUserIfCurrent(this), r2 && this.auth._notifyListenersIfCurrent(this);
  }
  async delete() {
    if (n(this.auth.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this.auth));
    const e2 = await this.getIdToken();
    return await _logoutIfInvalidated(this, (async function deleteAccount(e3, t2) {
      return _performApiRequest(e3, "POST", "/v1/accounts:delete", t2);
    })(this.auth, { idToken: e2 })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut();
  }
  toJSON() {
    return { uid: this.uid, email: this.email || void 0, emailVerified: this.emailVerified, displayName: this.displayName || void 0, isAnonymous: this.isAnonymous, photoURL: this.photoURL || void 0, phoneNumber: this.phoneNumber || void 0, tenantId: this.tenantId || void 0, providerData: this.providerData.map((e2) => ({ ...e2 })), stsTokenManager: this.stsTokenManager.toJSON(), _redirectEventId: this._redirectEventId, ...this.metadata.toJSON(), apiKey: this.auth.config.apiKey, appName: this.auth.name };
  }
  get refreshToken() {
    return this.stsTokenManager.refreshToken || "";
  }
  static _fromJSON(e2, t2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h;
    const r2 = (_a = t2.displayName) != null ? _a : void 0, n2 = (_b = t2.email) != null ? _b : void 0, i2 = (_c = t2.phoneNumber) != null ? _c : void 0, s2 = (_d = t2.photoURL) != null ? _d : void 0, o2 = (_e2 = t2.tenantId) != null ? _e2 : void 0, a2 = (_f = t2._redirectEventId) != null ? _f : void 0, c2 = (_g = t2.createdAt) != null ? _g : void 0, u2 = (_h = t2.lastLoginAt) != null ? _h : void 0, { uid: d2, emailVerified: l2, isAnonymous: h2, providerData: p2, stsTokenManager: f2 } = t2;
    _assert(d2 && f2, e2, "internal-error");
    const m2 = StsTokenManager.fromJSON(this.name, f2);
    _assert("string" == typeof d2, e2, "internal-error"), assertStringOrUndefined(r2, e2.name), assertStringOrUndefined(n2, e2.name), _assert("boolean" == typeof l2, e2, "internal-error"), _assert("boolean" == typeof h2, e2, "internal-error"), assertStringOrUndefined(i2, e2.name), assertStringOrUndefined(s2, e2.name), assertStringOrUndefined(o2, e2.name), assertStringOrUndefined(a2, e2.name), assertStringOrUndefined(c2, e2.name), assertStringOrUndefined(u2, e2.name);
    const g2 = new UserImpl({ uid: d2, auth: e2, email: n2, emailVerified: l2, displayName: r2, isAnonymous: h2, photoURL: s2, phoneNumber: i2, tenantId: o2, stsTokenManager: m2, createdAt: c2, lastLoginAt: u2 });
    return p2 && Array.isArray(p2) && (g2.providerData = p2.map((e3) => ({ ...e3 }))), a2 && (g2._redirectEventId = a2), g2;
  }
  static async _fromIdTokenResponse(e2, t2, r2 = false) {
    const n2 = new StsTokenManager();
    n2.updateFromServerResponse(t2);
    const i2 = new UserImpl({ uid: t2.localId, auth: e2, stsTokenManager: n2, isAnonymous: r2 });
    return await _reloadWithoutSaving(i2), i2;
  }
  static async _fromGetAccountInfoResponse(e2, t2, r2) {
    const n2 = t2.users[0];
    _assert(void 0 !== n2.localId, "internal-error");
    const i2 = void 0 !== n2.providerUserInfo ? extractProviderData(n2.providerUserInfo) : [], s2 = !(n2.email && n2.passwordHash || (i2 == null ? void 0 : i2.length)), o2 = new StsTokenManager();
    o2.updateFromIdToken(r2);
    const a2 = new UserImpl({ uid: n2.localId, auth: e2, stsTokenManager: o2, isAnonymous: s2 }), c2 = { uid: n2.localId, displayName: n2.displayName || null, photoURL: n2.photoUrl || null, email: n2.email || null, emailVerified: n2.emailVerified || false, phoneNumber: n2.phoneNumber || null, tenantId: n2.tenantId || null, providerData: i2, metadata: new UserMetadata(n2.createdAt, n2.lastLoginAt), isAnonymous: !(n2.email && n2.passwordHash || (i2 == null ? void 0 : i2.length)) };
    return Object.assign(a2, c2), a2;
  }
}
const b = /* @__PURE__ */ new Map();
function _getInstance(e2) {
  debugAssert(e2 instanceof Function, "Expected a class definition");
  let t2 = b.get(e2);
  return t2 ? (debugAssert(t2 instanceof e2, "Instance stored in cache mismatched with class"), t2) : (t2 = new e2(), b.set(e2, t2), t2);
}
class InMemoryPersistence {
  constructor() {
    this.type = "NONE", this.storage = {};
  }
  async _isAvailable() {
    return true;
  }
  async _set(e2, t2) {
    this.storage[e2] = t2;
  }
  async _get(e2) {
    const t2 = this.storage[e2];
    return void 0 === t2 ? null : t2;
  }
  async _remove(e2) {
    delete this.storage[e2];
  }
  _addListener(e2, t2) {
  }
  _removeListener(e2, t2) {
  }
}
InMemoryPersistence.type = "NONE";
const O = InMemoryPersistence;
function _persistenceKeyName(e2, t2, r2) {
  return `firebase:${e2}:${t2}:${r2}`;
}
class PersistenceUserManager {
  constructor(e2, t2, r2, n2 = null) {
    this.persistence = e2, this.auth = t2, this.userKey = r2;
    const { config: i2, name: s2 } = this.auth;
    this.fullUserKey = _persistenceKeyName(this.userKey, i2.apiKey, s2), this.fullPersistenceKey = _persistenceKeyName("persistence", i2.apiKey, s2), this.initialUser = n2, this.boundEventHandler = () => {
      Promise.resolve(t2._onStorageEvent()).catch(() => {
      });
    };
    try {
      this.persistence._addListener(this.fullUserKey, this.boundEventHandler);
    } catch {
    }
  }
  clearInitialUser() {
    this.initialUser = null;
  }
  _consumeInitialUser() {
    const e2 = this.initialUser;
    return this.clearInitialUser(), e2;
  }
  setCurrentUser(e2) {
    return this.clearInitialUser(), this.persistence._set(this.fullUserKey, e2.toJSON());
  }
  async setCurrentUserIfSameUid(e2) {
    var _a;
    if (this.clearInitialUser(), !this.persistence._setIf) return await this.persistence._set(this.fullUserKey, e2.toJSON()), { persisted: true };
    const t2 = await this.persistence._setIf(this.fullUserKey, e2.toJSON(), (t3) => "object" == typeof t3 && null !== t3 && t3.uid === e2.uid);
    if (t2.persisted) return { persisted: true };
    const r2 = (_a = t2.existingValue) != null ? _a : null;
    if (!r2 || "object" != typeof r2) return { persisted: false, storedUser: null };
    try {
      return { persisted: false, storedUser: UserImpl._fromJSON(this.auth, r2) };
    } catch {
      return { persisted: false, storedUser: null };
    }
  }
  async getCurrentUser() {
    this.clearInitialUser();
    const e2 = await this.persistence._get(this.fullUserKey);
    if (!e2) return null;
    if ("string" == typeof e2) {
      const t2 = await getAccountInfo(this.auth, { idToken: e2 }).catch(() => {
      });
      return t2 ? UserImpl._fromGetAccountInfoResponse(this.auth, t2, e2) : null;
    }
    return UserImpl._fromJSON(this.auth, e2);
  }
  removeCurrentUser() {
    return this.clearInitialUser(), this.persistence._remove(this.fullUserKey);
  }
  savePersistenceForRedirect() {
    return this.persistence._set(this.fullPersistenceKey, this.persistence.type);
  }
  async setPersistence(e2) {
    if (this.persistence === e2) return;
    this.clearInitialUser();
    const t2 = await this.getCurrentUser();
    return await this.removeCurrentUser(), this.persistence = e2, t2 ? this.setCurrentUser(t2) : void 0;
  }
  delete() {
    this.clearInitialUser();
    try {
      this.persistence._removeListener(this.fullUserKey, this.boundEventHandler);
    } catch {
    }
  }
  static async create(e2, t2, r2 = "authUser") {
    if (!t2.length) return new PersistenceUserManager(_getInstance(O), e2, r2);
    const n2 = _persistenceKeyName(r2, e2.config.apiKey, e2.name);
    let i2 = null, s2 = null;
    const o2 = /* @__PURE__ */ new Set();
    for (const r3 of t2) {
      let t3 = null;
      try {
        t3 = await r3._get(n2);
      } catch {
        o2.add(r3);
        continue;
      }
      if (t3) try {
        let n3;
        if ("string" == typeof t3) {
          const r4 = await getAccountInfo(e2, { idToken: t3 }).catch(() => {
          });
          if (!r4) break;
          n3 = await UserImpl._fromGetAccountInfoResponse(e2, r4, t3);
        } else n3 = UserImpl._fromJSON(e2, t3);
        i2 = n3, s2 = r3;
        break;
      } catch {
      }
    }
    const a2 = /* @__PURE__ */ new Set(), c2 = (await Promise.all(t2.map(async (e3) => {
      try {
        if (e3._probeAvailability) {
          const { available: t3, timedOut: r3 } = await e3._probeAvailability();
          return t3 ? e3 : void (r3 && (o2.add(e3), a2.add(e3)));
        }
        if (await e3._isAvailable()) return e3;
      } catch {
        return;
      }
    }))).filter((e3) => e3);
    let u2 = c2[0] || _getInstance(O), d2 = null;
    s2 && i2 && (s2 !== u2 && (d2 = i2), u2 = s2);
    const l2 = a2.has(u2) ? i2 : null, h2 = c2.filter((e3) => e3._shouldAllowMigration);
    return u2._shouldAllowMigration && (h2.length || a2.has(u2)) ? (a2.has(u2) || (u2 = h2[0], d2 && await u2._set(n2, d2.toJSON())), await Promise.all(t2.map(async (e3) => {
      if (e3 !== u2 && !o2.has(e3)) try {
        await e3._remove(n2);
      } catch {
      }
    })), new PersistenceUserManager(u2, e2, r2, l2)) : new PersistenceUserManager(u2, e2, r2, l2);
  }
}
function _getBrowserName(e2) {
  const t2 = e2.toLowerCase();
  if (t2.includes("opera/") || t2.includes("opr/") || t2.includes("opios/")) return "Opera";
  if (_isIEMobile(t2)) return "IEMobile";
  if (t2.includes("msie") || t2.includes("trident/")) return "IE";
  if (t2.includes("edge/")) return "Edge";
  if (_isFirefox(t2)) return "Firefox";
  if (t2.includes("silk/")) return "Silk";
  if (_isBlackBerry(t2)) return "Blackberry";
  if (_isWebOS(t2)) return "Webos";
  if (_isSafari(t2)) return "Safari";
  if ((t2.includes("chrome/") || _isChromeIOS(t2)) && !t2.includes("edge/")) return "Chrome";
  if (_isAndroid(t2)) return "Android";
  {
    const t3 = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/, r2 = e2.match(t3);
    if (2 === (r2 == null ? void 0 : r2.length)) return r2[1];
  }
  return "Other";
}
function _isFirefox(e2 = getUA()) {
  return /firefox\//i.test(e2);
}
function _isSafari(e2 = getUA()) {
  const t2 = e2.toLowerCase();
  return t2.includes("safari/") && !t2.includes("chrome/") && !t2.includes("crios/") && !t2.includes("android");
}
function _isChromeIOS(e2 = getUA()) {
  return /crios\//i.test(e2);
}
function _isIEMobile(e2 = getUA()) {
  return /iemobile/i.test(e2);
}
function _isAndroid(e2 = getUA()) {
  return /android/i.test(e2);
}
function _isBlackBerry(e2 = getUA()) {
  return /blackberry/i.test(e2);
}
function _isWebOS(e2 = getUA()) {
  return /webos/i.test(e2);
}
function _isIOS(e2 = getUA()) {
  return /iphone|ipad|ipod/i.test(e2) || /macintosh/i.test(e2) && /mobile/i.test(e2);
}
function _isIE10() {
  return (function isIE() {
    const e2 = getUA();
    return e2.indexOf("MSIE ") >= 0 || e2.indexOf("Trident/") >= 0;
  })() && 10 === document.documentMode;
}
function _isMobileBrowser(e2 = getUA()) {
  return _isIOS(e2) || _isAndroid(e2) || _isWebOS(e2) || _isBlackBerry(e2) || /windows phone/i.test(e2) || _isIEMobile(e2);
}
function _getClientVersion(e2, t2 = []) {
  let n2;
  switch (e2) {
    case "Browser":
      n2 = _getBrowserName(getUA());
      break;
    case "Worker":
      n2 = `${_getBrowserName(getUA())}-${e2}`;
      break;
    default:
      n2 = e2;
  }
  const i2 = t2.length ? t2.join(",") : "FirebaseCore-web";
  return `${n2}/JsCore/${r}/${i2}`;
}
class AuthMiddlewareQueue {
  constructor(e2) {
    this.auth = e2, this.queue = [];
  }
  pushCallback(e2, t2) {
    const wrappedCallback = (t3) => new Promise((r3, n2) => {
      try {
        r3(e2(t3));
      } catch (e3) {
        n2(e3);
      }
    });
    wrappedCallback.onAbort = t2, this.queue.push(wrappedCallback);
    const r2 = this.queue.length - 1;
    return () => {
      this.queue[r2] = () => Promise.resolve();
    };
  }
  async runMiddleware(e2) {
    if (this.auth.currentUser === e2) return;
    const t2 = [];
    try {
      for (const r2 of this.queue) await r2(e2), r2.onAbort && t2.push(r2.onAbort);
    } catch (e3) {
      t2.reverse();
      for (const e4 of t2) try {
        e4();
      } catch (e5) {
      }
      throw this.auth._errorFactory.create("login-blocked", { originalMessage: e3 == null ? void 0 : e3.message });
    }
  }
}
class PasswordPolicyImpl {
  constructor(e2) {
    var _a, _b, _c, _d;
    const t2 = e2.customStrengthOptions;
    this.customStrengthOptions = {}, this.customStrengthOptions.minPasswordLength = (_a = t2.minPasswordLength) != null ? _a : 6, t2.maxPasswordLength && (this.customStrengthOptions.maxPasswordLength = t2.maxPasswordLength), void 0 !== t2.containsLowercaseCharacter && (this.customStrengthOptions.containsLowercaseLetter = t2.containsLowercaseCharacter), void 0 !== t2.containsUppercaseCharacter && (this.customStrengthOptions.containsUppercaseLetter = t2.containsUppercaseCharacter), void 0 !== t2.containsNumericCharacter && (this.customStrengthOptions.containsNumericCharacter = t2.containsNumericCharacter), void 0 !== t2.containsNonAlphanumericCharacter && (this.customStrengthOptions.containsNonAlphanumericCharacter = t2.containsNonAlphanumericCharacter), this.enforcementState = e2.enforcementState, "ENFORCEMENT_STATE_UNSPECIFIED" === this.enforcementState && (this.enforcementState = "OFF"), this.allowedNonAlphanumericCharacters = (_c = (_b = e2.allowedNonAlphanumericCharacters) == null ? void 0 : _b.join("")) != null ? _c : "", this.forceUpgradeOnSignin = (_d = e2.forceUpgradeOnSignin) != null ? _d : false, this.schemaVersion = e2.schemaVersion;
  }
  validatePassword(e2) {
    var _a, _b, _c, _d, _e2, _f;
    const t2 = { isValid: true, passwordPolicy: this };
    return this.validatePasswordLengthOptions(e2, t2), this.validatePasswordCharacterOptions(e2, t2), t2.isValid && (t2.isValid = (_a = t2.meetsMinPasswordLength) != null ? _a : true), t2.isValid && (t2.isValid = (_b = t2.meetsMaxPasswordLength) != null ? _b : true), t2.isValid && (t2.isValid = (_c = t2.containsLowercaseLetter) != null ? _c : true), t2.isValid && (t2.isValid = (_d = t2.containsUppercaseLetter) != null ? _d : true), t2.isValid && (t2.isValid = (_e2 = t2.containsNumericCharacter) != null ? _e2 : true), t2.isValid && (t2.isValid = (_f = t2.containsNonAlphanumericCharacter) != null ? _f : true), t2;
  }
  validatePasswordLengthOptions(e2, t2) {
    const r2 = this.customStrengthOptions.minPasswordLength, n2 = this.customStrengthOptions.maxPasswordLength;
    r2 && (t2.meetsMinPasswordLength = e2.length >= r2), n2 && (t2.meetsMaxPasswordLength = e2.length <= n2);
  }
  validatePasswordCharacterOptions(e2, t2) {
    let r2;
    this.updatePasswordCharacterOptionsStatuses(t2, false, false, false, false);
    for (let n2 = 0; n2 < e2.length; n2++) r2 = e2.charAt(n2), this.updatePasswordCharacterOptionsStatuses(t2, r2 >= "a" && r2 <= "z", r2 >= "A" && r2 <= "Z", r2 >= "0" && r2 <= "9", this.allowedNonAlphanumericCharacters.includes(r2));
  }
  updatePasswordCharacterOptionsStatuses(e2, t2, r2, n2, i2) {
    this.customStrengthOptions.containsLowercaseLetter && (e2.containsLowercaseLetter || (e2.containsLowercaseLetter = t2)), this.customStrengthOptions.containsUppercaseLetter && (e2.containsUppercaseLetter || (e2.containsUppercaseLetter = r2)), this.customStrengthOptions.containsNumericCharacter && (e2.containsNumericCharacter || (e2.containsNumericCharacter = n2)), this.customStrengthOptions.containsNonAlphanumericCharacter && (e2.containsNonAlphanumericCharacter || (e2.containsNonAlphanumericCharacter = i2));
  }
}
class AuthImpl {
  constructor(e2, t2, r2, n2) {
    this.app = e2, this.heartbeatServiceProvider = t2, this.appCheckServiceProvider = r2, this.config = n2, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Subscription(this), this.idTokenSubscription = new Subscription(this), this.beforeStateQueue = new AuthMiddlewareQueue(this), this.redirectUser = null, this.isProactiveRefreshEnabled = false, this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1, this._canInitEmulator = true, this._isInitialized = false, this._deleted = false, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = T, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this._projectPasswordPolicy = null, this._tenantPasswordPolicies = {}, this._resolvePersistenceManagerAvailable = void 0, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = { appVerificationDisabledForTesting: false }, this.frameworks = [], this.name = e2.name, this.clientVersion = n2.sdkClientVersion, this._persistenceManagerAvailable = new Promise((e3) => this._resolvePersistenceManagerAvailable = e3);
  }
  _initializeWithPersistence(e2, t2) {
    return t2 && (this._popupRedirectResolver = _getInstance(t2)), this._initializationPromise = this.queue(async () => {
      var _a, _b, _c;
      if (!this._deleted) {
        try {
          this.persistenceManager = await PersistenceUserManager.create(this, e2);
        } catch (e3) {
          _logWarn(`Failed to initialize persistence: ${e3}`), this.persistenceManager = await PersistenceUserManager.create(this, []);
        } finally {
          (_a = this._resolvePersistenceManagerAvailable) == null ? void 0 : _a.call(this);
        }
        if (!this._deleted) {
          if ((_b = this._popupRedirectResolver) == null ? void 0 : _b._shouldInitProactively) try {
            await this._popupRedirectResolver._initialize(this);
          } catch (e3) {
          }
          try {
            await this.initializeCurrentUser(t2);
          } catch (e3) {
            _logWarn(`Failed to initialize current user: ${e3}`);
          }
          this.lastNotifiedUid = ((_c = this.currentUser) == null ? void 0 : _c.uid) || null, this._deleted || (this._isInitialized = true);
        }
      }
    }), this._initializationPromise;
  }
  async _onStorageEvent() {
    if (this._deleted) return;
    let e2 = null;
    await this.queue(async () => {
      if (this._deleted) return;
      const t2 = await this.assertedPersistence.getCurrentUser();
      if (!this._deleted && (this.currentUser || t2)) {
        if (this.currentUser && t2 && this.currentUser.uid === t2.uid) {
          const r2 = this._currentUser.stsTokenManager.accessToken;
          return this._currentUser._assign(t2), this._currentUser.stsTokenManager.accessToken && !this._currentUser.stsTokenManager.isExpired ? void (r2 !== this._currentUser.stsTokenManager.accessToken && this.notifyAuthListeners()) : void (e2 = this._currentUser);
        }
        t2 && _assert(this.tenantId === t2.tenantId, this, "tenant-id-mismatch"), await this.directlySetCurrentUser(t2, false, true), this.notifyAuthListeners();
      }
    }), e2 && !this._deleted && await e2.getIdToken();
  }
  async initializeCurrentUserFromIdToken(e2) {
    try {
      const t2 = await getAccountInfo(this, { idToken: e2 }), r2 = await UserImpl._fromGetAccountInfoResponse(this, t2, e2);
      await this.directlySetCurrentUser(r2);
    } catch (e3) {
      console.warn("FirebaseServerApp could not login user with provided authIdToken: ", e3), await this.directlySetCurrentUser(null);
    }
  }
  async initializeCurrentUser(e2) {
    var _a, _b;
    if (n(this.app)) {
      const e3 = this.app.settings.authIdToken;
      return e3 ? new Promise((t3) => {
        setTimeout(() => this.initializeCurrentUserFromIdToken(e3).then(t3, t3));
      }) : this.directlySetCurrentUser(null);
    }
    const t2 = (_a = this.assertedPersistence._consumeInitialUser()) != null ? _a : await this.assertedPersistence.getCurrentUser(), r2 = t2 ? JSON.stringify(t2.toJSON()) : null;
    let i2 = t2, s2 = false;
    if (e2 && this.config.authDomain) {
      await this.getOrInitRedirectPersistenceManager();
      const t3 = (_b = this.redirectUser) == null ? void 0 : _b._redirectEventId, r3 = i2 == null ? void 0 : i2._redirectEventId, n2 = await this.tryRedirectSignIn(e2);
      t3 && t3 !== r3 || !(n2 == null ? void 0 : n2.user) || (i2 = n2.user, s2 = true);
    }
    if (!i2) return this.directlySetCurrentUser(null);
    if (!i2._redirectEventId) {
      if (s2) try {
        await this.beforeStateQueue.runMiddleware(i2);
      } catch (e3) {
        i2 = t2, this._popupRedirectResolver._overrideRedirectResult(this, () => Promise.reject(e3));
      }
      return i2 ? this.reloadAndSetCurrentUserOrClear(i2, i2 === t2 ? r2 : null) : this.directlySetCurrentUser(null);
    }
    return _assert(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === i2._redirectEventId ? this.directlySetCurrentUser(i2, false, i2 === t2) : this.reloadAndSetCurrentUserOrClear(i2, i2 === t2 ? r2 : null);
  }
  async tryRedirectSignIn(e2) {
    let t2 = null;
    try {
      t2 = await this._popupRedirectResolver._completeRedirectFn(this, e2, true);
    } catch (e3) {
      await this._setRedirectUser(null);
    }
    return t2;
  }
  async reloadAndSetCurrentUserOrClear(e2, t2 = null) {
    try {
      await _reloadWithoutSaving(e2);
    } catch (e3) {
      if (_isUserInvalidated(e3)) return this.directlySetCurrentUser(null);
    }
    const r2 = null !== t2, n2 = r2 && JSON.stringify(e2.toJSON()) === t2;
    return !r2 || n2 ? this.directlySetCurrentUser(e2, false, n2) : (await this.directlySetCurrentUser(e2, false, true), this.directlyPersistUserIfSameUid(e2));
  }
  useDeviceLanguage() {
    this.languageCode = (function _getUserLanguage() {
      if ("undefined" == typeof navigator) return null;
      const e2 = navigator;
      return e2.languages && e2.languages[0] || e2.language || null;
    })();
  }
  async _delete() {
    this._deleted = true;
  }
  async updateCurrentUser(e2) {
    if (n(this.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this));
    const t2 = e2 ? getModularInstance(e2) : null;
    return t2 && _assert(t2.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(t2 && t2._clone(this));
  }
  async _updateCurrentUser(e2, t2 = false) {
    if (!this._deleted) return e2 && _assert(this.tenantId === e2.tenantId, this, "tenant-id-mismatch"), t2 || await this.beforeStateQueue.runMiddleware(e2), this.queue(async () => {
      this._deleted || (await this.directlySetCurrentUser(e2, true), this.notifyAuthListeners());
    });
  }
  async signOut() {
    return n(this.app) ? Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this)) : (await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, true));
  }
  setPersistence(e2) {
    return n(this.app) ? Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this)) : this.queue(async () => {
      await this.assertedPersistence.setPersistence(_getInstance(e2));
    });
  }
  _getRecaptchaConfig() {
    return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId];
  }
  async validatePassword(e2) {
    this._getPasswordPolicyInternal() || await this._updatePasswordPolicy();
    const t2 = this._getPasswordPolicyInternal();
    return t2.schemaVersion !== this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION ? Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version", {})) : t2.validatePassword(e2);
  }
  _getPasswordPolicyInternal() {
    return null === this.tenantId ? this._projectPasswordPolicy : this._tenantPasswordPolicies[this.tenantId];
  }
  async _updatePasswordPolicy() {
    const e2 = await (async function _getPasswordPolicy(e3, t3 = {}) {
      return _performApiRequest(e3, "GET", "/v2/passwordPolicy", _addTidIfNecessary(e3, t3));
    })(this), t2 = new PasswordPolicyImpl(e2);
    null === this.tenantId ? this._projectPasswordPolicy = t2 : this._tenantPasswordPolicies[this.tenantId] = t2;
  }
  _getPersistenceType() {
    return this.assertedPersistence.persistence.type;
  }
  _getPersistence() {
    return this.assertedPersistence.persistence;
  }
  _updateErrorMap(e2) {
    this._errorFactory = new ErrorFactory("auth", "Firebase", e2());
  }
  onAuthStateChanged(e2, t2, r2) {
    return this.registerStateListener(this.authStateSubscription, e2, t2, r2);
  }
  beforeAuthStateChanged(e2, t2) {
    return this.beforeStateQueue.pushCallback(e2, t2);
  }
  onIdTokenChanged(e2, t2, r2) {
    return this.registerStateListener(this.idTokenSubscription, e2, t2, r2);
  }
  authStateReady() {
    return new Promise((e2, t2) => {
      if (this.currentUser) e2();
      else {
        const r2 = this.onAuthStateChanged(() => {
          r2(), e2();
        }, t2);
      }
    });
  }
  async revokeAccessToken(e2) {
    if (this.currentUser) {
      const t2 = { providerId: "apple.com", tokenType: "ACCESS_TOKEN", token: e2, idToken: await this.currentUser.getIdToken() };
      null != this.tenantId && (t2.tenantId = this.tenantId), await (async function revokeToken(e3, t3) {
        return _performApiRequest(e3, "POST", "/v2/accounts:revokeToken", _addTidIfNecessary(e3, t3));
      })(this, t2);
    }
  }
  toJSON() {
    var _a;
    return { apiKey: this.config.apiKey, authDomain: this.config.authDomain, appName: this.name, currentUser: (_a = this._currentUser) == null ? void 0 : _a.toJSON() };
  }
  async _setRedirectUser(e2, t2) {
    const r2 = await this.getOrInitRedirectPersistenceManager(t2);
    return null === e2 ? r2.removeCurrentUser() : r2.setCurrentUser(e2);
  }
  async getOrInitRedirectPersistenceManager(e2) {
    if (!this.redirectPersistenceManager) {
      const t2 = e2 && _getInstance(e2) || this._popupRedirectResolver;
      _assert(t2, this, "argument-error"), this.redirectPersistenceManager = await PersistenceUserManager.create(this, [_getInstance(t2._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser();
    }
    return this.redirectPersistenceManager;
  }
  async _redirectUserForId(e2) {
    var _a, _b;
    return this._isInitialized && await this.queue(async () => {
    }), ((_a = this._currentUser) == null ? void 0 : _a._redirectEventId) === e2 ? this._currentUser : ((_b = this.redirectUser) == null ? void 0 : _b._redirectEventId) === e2 ? this.redirectUser : null;
  }
  async directlyPersistUserIfSameUid(e2) {
    var _a;
    if (e2 !== this.currentUser || this._deleted) return;
    if (!this.persistenceManager) return;
    let t2;
    try {
      t2 = await this.persistenceManager.setCurrentUserIfSameUid(e2);
    } catch (e3) {
      const t3 = _errorWithCustomMessage(this, "internal-error", `An internal AuthError has occurred: ${(e3 == null ? void 0 : e3.message) || String(e3)}`);
      throw t3.customData = { originalError: e3 }, t3;
    }
    if (!this._deleted && e2 === this.currentUser && !t2.persisted) {
      const e3 = (_a = t2.storedUser) != null ? _a : null;
      e3 && _assert(this.tenantId === e3.tenantId, this, "tenant-id-mismatch"), await this.directlySetCurrentUser(e3, false, true), this.notifyAuthListeners();
    }
  }
  async _persistUserIfCurrent(e2) {
    if (e2 === this.currentUser) return this.queue(() => this.directlyPersistUserIfSameUid(e2));
  }
  _notifyListenersIfCurrent(e2) {
    e2 === this.currentUser && this.notifyAuthListeners();
  }
  _key() {
    return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`;
  }
  _startProactiveRefresh() {
    this.isProactiveRefreshEnabled = true, this.currentUser && this._currentUser._startProactiveRefresh();
  }
  _stopProactiveRefresh() {
    this.isProactiveRefreshEnabled = false, this.currentUser && this._currentUser._stopProactiveRefresh();
  }
  get _currentUser() {
    return this.currentUser;
  }
  notifyAuthListeners() {
    var _a, _b;
    if (!this._isInitialized || this._deleted) return;
    this.idTokenSubscription.next(this.currentUser);
    const e2 = (_b = (_a = this.currentUser) == null ? void 0 : _a.uid) != null ? _b : null;
    this.lastNotifiedUid !== e2 && (this.lastNotifiedUid = e2, this.authStateSubscription.next(this.currentUser));
  }
  registerStateListener(e2, t2, r2, n2) {
    if (this._deleted) return () => {
    };
    const i2 = "function" == typeof t2 ? t2 : t2.next.bind(t2);
    let s2 = false;
    const o2 = this._isInitialized ? Promise.resolve() : this._initializationPromise;
    if (_assert(o2, this, "internal-error"), o2.then(() => {
      s2 || i2(this.currentUser);
    }).catch((e3) => {
      if (!s2) if ("function" != typeof t2 && t2.error) t2.error(e3);
      else {
        if (!r2) throw e3;
        r2(e3);
      }
    }), "function" == typeof t2) {
      const i3 = e2.addObserver(t2, r2, n2);
      return () => {
        s2 = true, i3();
      };
    }
    {
      const r3 = e2.addObserver(t2);
      return () => {
        s2 = true, r3();
      };
    }
  }
  async directlySetCurrentUser(e2, t2 = false, r2 = false) {
    const updateInMemoryState = () => {
      this.currentUser && this.currentUser !== e2 && this._currentUser._stopProactiveRefresh(), e2 && this.isProactiveRefreshEnabled && !this._deleted && e2._startProactiveRefresh(), this.currentUser = e2;
    };
    if (t2 && !r2 || updateInMemoryState(), this.persistenceManager && !r2) try {
      e2 ? await this.persistenceManager.setCurrentUser(e2) : await this.persistenceManager.removeCurrentUser();
    } catch (e3) {
      const t3 = _errorWithCustomMessage(this, "internal-error", `An internal AuthError has occurred: ${(e3 == null ? void 0 : e3.message) || String(e3)}`);
      throw t3.customData = { originalError: e3 }, t3;
    }
    if (t2 && !r2) {
      if (this._deleted) return void (this.currentUser && this._currentUser._stopProactiveRefresh());
      updateInMemoryState();
    }
  }
  queue(e2) {
    return this.operations = this.operations.then(e2, e2), this.operations;
  }
  get assertedPersistence() {
    return _assert(this.persistenceManager, this, "internal-error"), this.persistenceManager;
  }
  _logFramework(e2) {
    e2 && !this.frameworks.includes(e2) && (this.frameworks.push(e2), this.frameworks.sort(), this.clientVersion = _getClientVersion(this.config.clientPlatform, this._getFrameworks()));
  }
  _getFrameworks() {
    return this.frameworks;
  }
  async _getAdditionalHeaders() {
    var _a;
    const e2 = { "X-Client-Version": this.clientVersion };
    this.app.options.appId && (e2["X-Firebase-gmpid"] = this.app.options.appId);
    const t2 = await ((_a = this.heartbeatServiceProvider.getImmediate({ optional: true })) == null ? void 0 : _a.getHeartbeatsHeader());
    t2 && (e2["X-Firebase-Client"] = t2);
    const r2 = await this._getAppCheckToken();
    return r2 && (e2["X-Firebase-AppCheck"] = r2), e2;
  }
  async _getAppCheckToken() {
    var _a;
    if (n(this.app) && this.app.settings.appCheckToken) return this.app.settings.appCheckToken;
    const e2 = await ((_a = this.appCheckServiceProvider.getImmediate({ optional: true })) == null ? void 0 : _a.getToken());
    return (e2 == null ? void 0 : e2.error) && _logWarn(`Error while retrieving App Check token: ${e2.error}`), e2 == null ? void 0 : e2.token;
  }
}
function _castAuth(e2) {
  return getModularInstance(e2);
}
class Subscription {
  constructor(e2) {
    this.auth = e2, this.observer = null, this.addObserver = (function createSubscribe(e3, t2) {
      const r2 = new ObserverProxy(e3, t2);
      return r2.subscribe.bind(r2);
    })((e3) => this.observer = e3);
  }
  get next() {
    return _assert(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer);
  }
}
let N = { async loadJS() {
  throw new Error("Unable to load external scripts");
}, recaptchaV2Script: "", recaptchaEnterpriseScript: "", gapiScript: "" };
function _loadJS(e2) {
  return N.loadJS(e2);
}
function _generateCallbackName(e2) {
  return `__${e2}${Math.floor(1e6 * Math.random())}`;
}
const L = 1e12;
class MockReCaptcha {
  constructor(e2) {
    this.auth = e2, this.counter = L, this._widgets = /* @__PURE__ */ new Map();
  }
  render(e2, t2) {
    const r2 = this.counter;
    return this._widgets.set(r2, new MockWidget(e2, this.auth.name, t2 || {})), this.counter++, r2;
  }
  reset(e2) {
    var _a;
    const t2 = e2 || L;
    (_a = this._widgets.get(t2)) == null ? void 0 : _a.delete(), this._widgets.delete(t2);
  }
  getResponse(e2) {
    var _a;
    const t2 = e2 || L;
    return ((_a = this._widgets.get(t2)) == null ? void 0 : _a.getResponse()) || "";
  }
  async execute(e2) {
    var _a;
    const t2 = e2 || L;
    return (_a = this._widgets.get(t2)) == null ? void 0 : _a.execute(), "";
  }
}
class MockGreCAPTCHATopLevel {
  constructor() {
    this.enterprise = new MockGreCAPTCHA();
  }
  ready(e2) {
    e2();
  }
  execute(e2, t2) {
    return Promise.resolve("token");
  }
  render(e2, t2) {
    return "";
  }
}
class MockGreCAPTCHA {
  ready(e2) {
    e2();
  }
  execute(e2, t2) {
    return Promise.resolve("token");
  }
  render(e2, t2) {
    return "";
  }
}
class MockWidget {
  constructor(e2, t2, r2) {
    this.params = r2, this.timerId = null, this.deleted = false, this.responseToken = null, this.clickHandler = () => {
      this.execute();
    };
    const n2 = "string" == typeof e2 ? document.getElementById(e2) : e2;
    _assert(n2, "argument-error", { appName: t2 }), this.container = n2, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler);
  }
  getResponse() {
    return this.checkIfDeleted(), this.responseToken;
  }
  delete() {
    this.checkIfDeleted(), this.deleted = true, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler);
  }
  execute() {
    this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout(() => {
      this.responseToken = (function generateRandomAlphaNumericString(e3) {
        const t3 = [], r2 = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        for (let n2 = 0; n2 < e3; n2++) t3.push(r2.charAt(Math.floor(Math.random() * r2.length)));
        return t3.join("");
      })(50);
      const { callback: e2, "expired-callback": t2 } = this.params;
      if (e2) try {
        e2(this.responseToken);
      } catch (e3) {
      }
      this.timerId = window.setTimeout(() => {
        if (this.timerId = null, this.responseToken = null, t2) try {
          t2();
        } catch (e3) {
        }
        this.isVisible && this.execute();
      }, 6e4);
    }, 500));
  }
  checkIfDeleted() {
    if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!");
  }
}
const D = "NO_RECAPTCHA", U = "onFirebaseAuthREInstanceReady";
class RecaptchaEnterpriseVerifier {
  constructor(e2) {
    this.type = "recaptcha-enterprise", this.auth = _castAuth(e2);
  }
  async verify(e2 = "verify", t2 = false) {
    function retrieveRecaptchaToken(t3, r2, n2) {
      const i2 = window.grecaptcha;
      isEnterprise(i2) ? i2.enterprise.ready(() => {
        i2.enterprise.execute(t3, { action: e2 }).then((e3) => {
          r2(e3);
        }).catch(() => {
          r2(D);
        });
      }) : n2(Error("No reCAPTCHA enterprise script loaded."));
    }
    if (this.auth.settings.appVerificationDisabledForTesting) {
      return new MockGreCAPTCHATopLevel().execute("siteKey", { action: "verify" });
    }
    return new Promise((e3, r2) => {
      (async function retrieveSiteKey(e4) {
        if (!t2) {
          if (null == e4.tenantId && null != e4._agentRecaptchaConfig) return e4._agentRecaptchaConfig.siteKey;
          if (null != e4.tenantId && void 0 !== e4._tenantRecaptchaConfigs[e4.tenantId]) return e4._tenantRecaptchaConfigs[e4.tenantId].siteKey;
        }
        return new Promise(async (t3, r3) => {
          getRecaptchaConfig(e4, { clientType: "CLIENT_TYPE_WEB", version: "RECAPTCHA_ENTERPRISE" }).then((n2) => {
            if (void 0 !== n2.recaptchaKey) {
              const r4 = new RecaptchaConfig(n2);
              return null == e4.tenantId ? e4._agentRecaptchaConfig = r4 : e4._tenantRecaptchaConfigs[e4.tenantId] = r4, t3(r4.siteKey);
            }
            r3(new Error("recaptcha Enterprise site key undefined"));
          }).catch((e5) => {
            r3(e5);
          });
        });
      })(this.auth).then(async (n2) => {
        if (!t2 && isEnterprise(window.grecaptcha) && RecaptchaEnterpriseVerifier.scriptInjectionDeferred) await RecaptchaEnterpriseVerifier.scriptInjectionDeferred.promise, retrieveRecaptchaToken(n2, e3, r2);
        else {
          if ("undefined" == typeof window) return void r2(new Error("RecaptchaVerifier is only supported in browser"));
          let t3 = (function _recaptchaEnterpriseScriptUrl() {
            return N.recaptchaEnterpriseScript;
          })();
          0 !== t3.length && (t3 += n2 + `&onload=${U}`), RecaptchaEnterpriseVerifier.scriptInjectionDeferred = new Deferred(), window[U] = () => {
            var _a;
            (_a = RecaptchaEnterpriseVerifier.scriptInjectionDeferred) == null ? void 0 : _a.resolve();
          }, _loadJS(t3).then(() => {
            var _a;
            return (_a = RecaptchaEnterpriseVerifier.scriptInjectionDeferred) == null ? void 0 : _a.promise;
          }).then(() => {
            retrieveRecaptchaToken(n2, e3, r2);
          }).catch((e4) => {
            r2(e4);
          });
        }
      }).catch((e4) => {
        r2(e4);
      });
    });
  }
}
async function injectRecaptchaFields(e2, t2, r2, n2 = false, i2 = false) {
  const s2 = new RecaptchaEnterpriseVerifier(e2);
  let o2;
  if (i2) o2 = D;
  else try {
    o2 = await s2.verify(r2);
  } catch (e3) {
    o2 = await s2.verify(r2, true);
  }
  const a2 = { ...t2 };
  if ("mfaSmsEnrollment" === r2 || "mfaSmsSignIn" === r2) {
    if ("phoneEnrollmentInfo" in a2) {
      const e3 = a2.phoneEnrollmentInfo.phoneNumber, t3 = a2.phoneEnrollmentInfo.recaptchaToken;
      Object.assign(a2, { phoneEnrollmentInfo: { phoneNumber: e3, recaptchaToken: t3, captchaResponse: o2, clientType: "CLIENT_TYPE_WEB", recaptchaVersion: "RECAPTCHA_ENTERPRISE" } });
    } else if ("phoneSignInInfo" in a2) {
      const e3 = a2.phoneSignInInfo.recaptchaToken;
      Object.assign(a2, { phoneSignInInfo: { recaptchaToken: e3, captchaResponse: o2, clientType: "CLIENT_TYPE_WEB", recaptchaVersion: "RECAPTCHA_ENTERPRISE" } });
    }
    return a2;
  }
  return n2 ? Object.assign(a2, { captchaResp: o2 }) : Object.assign(a2, { captchaResponse: o2 }), Object.assign(a2, { clientType: "CLIENT_TYPE_WEB" }), Object.assign(a2, { recaptchaVersion: "RECAPTCHA_ENTERPRISE" }), a2;
}
async function handleRecaptchaFlow(e2, t2, r2, n2, i2) {
  var _a, _b;
  if ("EMAIL_PASSWORD_PROVIDER" === i2) {
    if ((_a = e2._getRecaptchaConfig()) == null ? void 0 : _a.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")) {
      const i3 = await injectRecaptchaFields(e2, t2, r2, "getOobCode" === r2);
      return n2(e2, i3);
    }
    return n2(e2, t2).catch(async (i3) => {
      if ("auth/missing-recaptcha-token" === i3.code) {
        console.log(`${r2} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);
        const i4 = await injectRecaptchaFields(e2, t2, r2, "getOobCode" === r2);
        return n2(e2, i4);
      }
      return Promise.reject(i3);
    });
  }
  if ("PHONE_PROVIDER" === i2) {
    if ((_b = e2._getRecaptchaConfig()) == null ? void 0 : _b.isProviderEnabled("PHONE_PROVIDER")) {
      const i3 = await injectRecaptchaFields(e2, t2, r2);
      return n2(e2, i3).catch(async (i4) => {
        var _a2;
        if ("AUDIT" === ((_a2 = e2._getRecaptchaConfig()) == null ? void 0 : _a2.getProviderEnforcementState("PHONE_PROVIDER")) && ("auth/missing-recaptcha-token" === i4.code || "auth/invalid-app-credential" === i4.code)) {
          console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${r2} flow.`);
          const i5 = await injectRecaptchaFields(e2, t2, r2, false, true);
          return n2(e2, i5);
        }
        return Promise.reject(i4);
      });
    }
    {
      const i3 = await injectRecaptchaFields(e2, t2, r2, false, true);
      return n2(e2, i3);
    }
  }
  return Promise.reject(i2 + " provider is not supported.");
}
async function _initializeRecaptchaConfig(e2) {
  const t2 = _castAuth(e2), r2 = await getRecaptchaConfig(t2, { clientType: "CLIENT_TYPE_WEB", version: "RECAPTCHA_ENTERPRISE" }), n2 = new RecaptchaConfig(r2);
  if (null == t2.tenantId ? t2._agentRecaptchaConfig = n2 : t2._tenantRecaptchaConfigs[t2.tenantId] = n2, n2.isAnyProviderEnabled()) {
    new RecaptchaEnterpriseVerifier(t2).verify().catch(() => {
    });
  }
}
function initializeAuth(e2, t2) {
  const r2 = _getProvider(e2, "auth");
  if (r2.isInitialized()) {
    const e3 = r2.getImmediate();
    if (deepEqual(r2.getOptions(), t2 != null ? t2 : {})) return e3;
    _fail(e3, "already-initialized");
  }
  return r2.initialize({ options: t2 });
}
function connectAuthEmulator(e2, t2, r2) {
  const n2 = _castAuth(e2);
  _assert(/^https?:\/\//.test(t2), n2, "invalid-emulator-scheme");
  const i2 = !!(r2 == null ? void 0 : r2.disableWarnings), s2 = extractProtocol(t2), { host: o2, port: a2 } = (function extractHostAndPort(e3) {
    const t3 = extractProtocol(e3), r3 = /(\/\/)?([^?#/]+)/.exec(e3.substr(t3.length));
    if (!r3) return { host: "", port: null };
    const n3 = r3[2].split("@").pop() || "", i3 = /^(\[[^\]]+\])(:|$)/.exec(n3);
    if (i3) {
      const e4 = i3[1];
      return { host: e4, port: parsePort(n3.substr(e4.length + 1)) };
    }
    {
      const [e4, t4] = n3.split(":");
      return { host: e4, port: parsePort(t4) };
    }
  })(t2), c2 = null === a2 ? "" : `:${a2}`, u2 = { url: `${s2}//${o2}${c2}/` }, d2 = Object.freeze({ host: o2, port: a2, protocol: s2.replace(":", ""), options: Object.freeze({ disableWarnings: i2 }) });
  if (!n2._canInitEmulator) return _assert(n2.config.emulator && n2.emulatorConfig, n2, "emulator-config-failed"), void _assert(deepEqual(u2, n2.config.emulator) && deepEqual(d2, n2.emulatorConfig), n2, "emulator-config-failed");
  n2.config.emulator = u2, n2.emulatorConfig = d2, n2.settings.appVerificationDisabledForTesting = true, isCloudWorkstation(o2) ? (async function pingServer(e3) {
    return (await fetch(e3, { credentials: "include" })).ok;
  })(`${s2}//${o2}${c2}`) : i2 || (function emitEmulatorWarning() {
    function attachBanner() {
      const e3 = document.createElement("p"), t3 = e3.style;
      e3.innerText = "Running in emulator mode. Do not use with production credentials.", t3.position = "fixed", t3.width = "100%", t3.backgroundColor = "#ffffff", t3.border = ".1em solid #000000", t3.color = "#b50000", t3.bottom = "0px", t3.left = "0px", t3.margin = "0px", t3.zIndex = "10000", t3.textAlign = "center", e3.classList.add("firebase-emulator-warning"), document.body.appendChild(e3);
    }
    "undefined" != typeof console && "function" == typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
    "undefined" != typeof window && "undefined" != typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", attachBanner) : attachBanner());
  })();
}
function extractProtocol(e2) {
  const t2 = e2.indexOf(":");
  return t2 < 0 ? "" : e2.substr(0, t2 + 1);
}
function parsePort(e2) {
  if (!e2) return null;
  const t2 = Number(e2);
  return isNaN(t2) ? null : t2;
}
RecaptchaEnterpriseVerifier.scriptInjectionDeferred = null;
class AuthCredential {
  constructor(e2, t2) {
    this.providerId = e2, this.signInMethod = t2;
  }
  toJSON() {
    return debugFail("not implemented");
  }
  _getIdTokenResponse(e2) {
    return debugFail("not implemented");
  }
  _linkToIdToken(e2, t2) {
    return debugFail("not implemented");
  }
  _getReauthenticationResolver(e2) {
    return debugFail("not implemented");
  }
}
async function resetPassword(e2, t2) {
  return _performApiRequest(e2, "POST", "/v1/accounts:resetPassword", _addTidIfNecessary(e2, t2));
}
async function linkEmailPassword(e2, t2) {
  return _performApiRequest(e2, "POST", "/v1/accounts:signUp", t2);
}
async function signInWithPassword(e2, t2) {
  return _performSignInRequest(e2, "POST", "/v1/accounts:signInWithPassword", _addTidIfNecessary(e2, t2));
}
async function sendOobCode(e2, t2) {
  return _performApiRequest(e2, "POST", "/v1/accounts:sendOobCode", _addTidIfNecessary(e2, t2));
}
async function sendPasswordResetEmail$1(e2, t2) {
  return sendOobCode(e2, t2);
}
async function sendSignInLinkToEmail$1(e2, t2) {
  return sendOobCode(e2, t2);
}
class EmailAuthCredential extends AuthCredential {
  constructor(e2, t2, r2, n2 = null) {
    super("password", r2), this._email = e2, this._password = t2, this._tenantId = n2;
  }
  static _fromEmailAndPassword(e2, t2) {
    return new EmailAuthCredential(e2, t2, "password");
  }
  static _fromEmailAndCode(e2, t2, r2 = null) {
    return new EmailAuthCredential(e2, t2, "emailLink", r2);
  }
  toJSON() {
    return { email: this._email, password: this._password, signInMethod: this.signInMethod, tenantId: this._tenantId };
  }
  static fromJSON(e2) {
    const t2 = "string" == typeof e2 ? JSON.parse(e2) : e2;
    if ((t2 == null ? void 0 : t2.email) && (t2 == null ? void 0 : t2.password)) {
      if ("password" === t2.signInMethod) return this._fromEmailAndPassword(t2.email, t2.password);
      if ("emailLink" === t2.signInMethod) return this._fromEmailAndCode(t2.email, t2.password, t2.tenantId);
    }
    return null;
  }
  async _getIdTokenResponse(e2) {
    switch (this.signInMethod) {
      case "password":
        return handleRecaptchaFlow(e2, { returnSecureToken: true, email: this._email, password: this._password, clientType: "CLIENT_TYPE_WEB" }, "signInWithPassword", signInWithPassword, "EMAIL_PASSWORD_PROVIDER");
      case "emailLink":
        return (async function signInWithEmailLink$1(e3, t2) {
          return _performSignInRequest(e3, "POST", "/v1/accounts:signInWithEmailLink", _addTidIfNecessary(e3, t2));
        })(e2, { email: this._email, oobCode: this._password });
      default:
        _fail(e2, "internal-error");
    }
  }
  async _linkToIdToken(e2, t2) {
    switch (this.signInMethod) {
      case "password":
        return handleRecaptchaFlow(e2, { idToken: t2, returnSecureToken: true, email: this._email, password: this._password, clientType: "CLIENT_TYPE_WEB" }, "signUpPassword", linkEmailPassword, "EMAIL_PASSWORD_PROVIDER");
      case "emailLink":
        return (async function signInWithEmailLinkForLinking(e3, t3) {
          return _performSignInRequest(e3, "POST", "/v1/accounts:signInWithEmailLink", _addTidIfNecessary(e3, t3));
        })(e2, { idToken: t2, email: this._email, oobCode: this._password });
      default:
        _fail(e2, "internal-error");
    }
  }
  _getReauthenticationResolver(e2) {
    return this._getIdTokenResponse(e2);
  }
}
async function signInWithIdp(e2, t2) {
  return _performSignInRequest(e2, "POST", "/v1/accounts:signInWithIdp", _addTidIfNecessary(e2, t2));
}
class OAuthCredential extends AuthCredential {
  constructor() {
    super(...arguments), this.pendingToken = null;
  }
  static _fromParams(e2) {
    const t2 = new OAuthCredential(e2.providerId, e2.signInMethod);
    return e2.idToken || e2.accessToken ? (e2.idToken && (t2.idToken = e2.idToken), e2.accessToken && (t2.accessToken = e2.accessToken), e2.nonce && !e2.pendingToken && (t2.nonce = e2.nonce), e2.pendingToken && (t2.pendingToken = e2.pendingToken)) : e2.oauthToken && e2.oauthTokenSecret ? (t2.accessToken = e2.oauthToken, t2.secret = e2.oauthTokenSecret) : _fail("argument-error"), t2;
  }
  toJSON() {
    return { idToken: this.idToken, accessToken: this.accessToken, secret: this.secret, nonce: this.nonce, pendingToken: this.pendingToken, providerId: this.providerId, signInMethod: this.signInMethod };
  }
  static fromJSON(e2) {
    const t2 = "string" == typeof e2 ? JSON.parse(e2) : e2, { providerId: r2, signInMethod: n2, ...i2 } = t2;
    if (!r2 || !n2) return null;
    const s2 = new OAuthCredential(r2, n2);
    return s2.idToken = i2.idToken || void 0, s2.accessToken = i2.accessToken || void 0, s2.secret = i2.secret, s2.nonce = i2.nonce, s2.pendingToken = i2.pendingToken || null, s2;
  }
  _getIdTokenResponse(e2) {
    return signInWithIdp(e2, this.buildRequest());
  }
  _linkToIdToken(e2, t2) {
    const r2 = this.buildRequest();
    return r2.idToken = t2, signInWithIdp(e2, r2);
  }
  _getReauthenticationResolver(e2) {
    const t2 = this.buildRequest();
    return t2.autoCreate = false, signInWithIdp(e2, t2);
  }
  buildRequest() {
    const e2 = { requestUri: "http://localhost", returnSecureToken: true };
    if (this.pendingToken) e2.pendingToken = this.pendingToken;
    else {
      const t2 = {};
      this.idToken && (t2.id_token = this.idToken), this.accessToken && (t2.access_token = this.accessToken), this.secret && (t2.oauth_token_secret = this.secret), t2.providerId = this.providerId, this.nonce && !this.pendingToken && (t2.nonce = this.nonce), e2.postBody = querystring(t2);
    }
    return e2;
  }
}
async function sendPhoneVerificationCode(e2, t2) {
  return _performApiRequest(e2, "POST", "/v1/accounts:sendVerificationCode", _addTidIfNecessary(e2, t2));
}
const M = { USER_NOT_FOUND: "user-not-found" };
class PhoneAuthCredential extends AuthCredential {
  constructor(e2) {
    super("phone", "phone"), this.params = e2;
  }
  static _fromVerification(e2, t2) {
    return new PhoneAuthCredential({ verificationId: e2, verificationCode: t2 });
  }
  static _fromTokenResponse(e2, t2) {
    return new PhoneAuthCredential({ phoneNumber: e2, temporaryProof: t2 });
  }
  _getIdTokenResponse(e2) {
    return (async function signInWithPhoneNumber$1(e3, t2) {
      return _performSignInRequest(e3, "POST", "/v1/accounts:signInWithPhoneNumber", _addTidIfNecessary(e3, t2));
    })(e2, this._makeVerificationRequest());
  }
  _linkToIdToken(e2, t2) {
    return (async function linkWithPhoneNumber$1(e3, t3) {
      const r2 = await _performSignInRequest(e3, "POST", "/v1/accounts:signInWithPhoneNumber", _addTidIfNecessary(e3, t3));
      if (r2.temporaryProof) throw _makeTaggedError(e3, "account-exists-with-different-credential", r2);
      return r2;
    })(e2, { idToken: t2, ...this._makeVerificationRequest() });
  }
  _getReauthenticationResolver(e2) {
    return (async function verifyPhoneNumberForExisting(e3, t2) {
      return _performSignInRequest(e3, "POST", "/v1/accounts:signInWithPhoneNumber", _addTidIfNecessary(e3, { ...t2, operation: "REAUTH" }), M);
    })(e2, this._makeVerificationRequest());
  }
  _makeVerificationRequest() {
    const { temporaryProof: e2, phoneNumber: t2, verificationId: r2, verificationCode: n2 } = this.params;
    return e2 && t2 ? { temporaryProof: e2, phoneNumber: t2 } : { sessionInfo: r2, code: n2 };
  }
  toJSON() {
    const e2 = { providerId: this.providerId };
    return this.params.phoneNumber && (e2.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (e2.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (e2.verificationCode = this.params.verificationCode), this.params.verificationId && (e2.verificationId = this.params.verificationId), e2;
  }
  static fromJSON(e2) {
    "string" == typeof e2 && (e2 = JSON.parse(e2));
    const { verificationId: t2, verificationCode: r2, phoneNumber: n2, temporaryProof: i2 } = e2;
    return r2 || t2 || n2 || i2 ? new PhoneAuthCredential({ verificationId: t2, verificationCode: r2, phoneNumber: n2, temporaryProof: i2 }) : null;
  }
}
class ActionCodeURL {
  constructor(e2) {
    var _a, _b, _c, _d, _e2, _f;
    const t2 = querystringDecode(extractQuerystring(e2)), r2 = (_a = t2.apiKey) != null ? _a : null, n2 = (_b = t2.oobCode) != null ? _b : null, i2 = (function parseMode(e3) {
      switch (e3) {
        case "recoverEmail":
          return "RECOVER_EMAIL";
        case "resetPassword":
          return "PASSWORD_RESET";
        case "signIn":
          return "EMAIL_SIGNIN";
        case "verifyEmail":
          return "VERIFY_EMAIL";
        case "verifyAndChangeEmail":
          return "VERIFY_AND_CHANGE_EMAIL";
        case "revertSecondFactorAddition":
          return "REVERT_SECOND_FACTOR_ADDITION";
        default:
          return null;
      }
    })((_c = t2.mode) != null ? _c : null);
    _assert(r2 && n2 && i2, "argument-error"), this.apiKey = r2, this.operation = i2, this.code = n2, this.continueUrl = (_d = t2.continueUrl) != null ? _d : null, this.languageCode = (_e2 = t2.lang) != null ? _e2 : null, this.tenantId = (_f = t2.tenantId) != null ? _f : null;
  }
  static parseLink(e2) {
    const t2 = (function parseDeepLink(e3) {
      const t3 = querystringDecode(extractQuerystring(e3)).link, r2 = t3 ? querystringDecode(extractQuerystring(t3)).deep_link_id : null, n2 = querystringDecode(extractQuerystring(e3)).deep_link_id;
      return (n2 ? querystringDecode(extractQuerystring(n2)).link : null) || n2 || r2 || t3 || e3;
    })(e2);
    try {
      return new ActionCodeURL(t2);
    } catch {
      return null;
    }
  }
}
function parseActionCodeURL(e2) {
  return ActionCodeURL.parseLink(e2);
}
class EmailAuthProvider {
  constructor() {
    this.providerId = EmailAuthProvider.PROVIDER_ID;
  }
  static credential(e2, t2) {
    return EmailAuthCredential._fromEmailAndPassword(e2, t2);
  }
  static credentialWithLink(e2, t2) {
    const r2 = ActionCodeURL.parseLink(t2);
    return _assert(r2, "argument-error"), EmailAuthCredential._fromEmailAndCode(e2, r2.code, r2.tenantId);
  }
}
EmailAuthProvider.PROVIDER_ID = "password", EmailAuthProvider.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", EmailAuthProvider.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
class FederatedAuthProvider {
  constructor(e2) {
    this.providerId = e2, this.defaultLanguageCode = null, this.customParameters = {};
  }
  setDefaultLanguage(e2) {
    this.defaultLanguageCode = e2;
  }
  setCustomParameters(e2) {
    return this.customParameters = e2, this;
  }
  getCustomParameters() {
    return this.customParameters;
  }
}
class BaseOAuthProvider extends FederatedAuthProvider {
  constructor() {
    super(...arguments), this.scopes = [];
  }
  addScope(e2) {
    return this.scopes.includes(e2) || this.scopes.push(e2), this;
  }
  getScopes() {
    return [...this.scopes];
  }
}
class OAuthProvider extends BaseOAuthProvider {
  static credentialFromJSON(e2) {
    const t2 = "string" == typeof e2 ? JSON.parse(e2) : e2;
    return _assert("providerId" in t2 && "signInMethod" in t2, "argument-error"), OAuthCredential._fromParams(t2);
  }
  credential(e2) {
    return this._credential({ ...e2, nonce: e2.rawNonce });
  }
  _credential(e2) {
    return _assert(e2.idToken || e2.accessToken, "argument-error"), OAuthCredential._fromParams({ ...e2, providerId: this.providerId, signInMethod: this.providerId });
  }
  static credentialFromResult(e2) {
    return OAuthProvider.oauthCredentialFromTaggedObject(e2);
  }
  static credentialFromError(e2) {
    return OAuthProvider.oauthCredentialFromTaggedObject(e2.customData || {});
  }
  static oauthCredentialFromTaggedObject({ _tokenResponse: e2 }) {
    if (!e2) return null;
    const { oauthIdToken: t2, oauthAccessToken: r2, oauthTokenSecret: n2, pendingToken: i2, nonce: s2, providerId: o2 } = e2;
    if (!(r2 || n2 || t2 || i2)) return null;
    if (!o2) return null;
    try {
      return new OAuthProvider(o2)._credential({ idToken: t2, accessToken: r2, nonce: s2, pendingToken: i2 });
    } catch (e3) {
      return null;
    }
  }
}
class FacebookAuthProvider extends BaseOAuthProvider {
  constructor() {
    super("facebook.com");
  }
  static credential(e2) {
    return OAuthCredential._fromParams({ providerId: FacebookAuthProvider.PROVIDER_ID, signInMethod: FacebookAuthProvider.FACEBOOK_SIGN_IN_METHOD, accessToken: e2 });
  }
  static credentialFromResult(e2) {
    return FacebookAuthProvider.credentialFromTaggedObject(e2);
  }
  static credentialFromError(e2) {
    return FacebookAuthProvider.credentialFromTaggedObject(e2.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e2 }) {
    if (!e2 || !("oauthAccessToken" in e2)) return null;
    if (!e2.oauthAccessToken) return null;
    try {
      return FacebookAuthProvider.credential(e2.oauthAccessToken);
    } catch {
      return null;
    }
  }
}
FacebookAuthProvider.FACEBOOK_SIGN_IN_METHOD = "facebook.com", FacebookAuthProvider.PROVIDER_ID = "facebook.com";
class GoogleAuthProvider extends BaseOAuthProvider {
  constructor() {
    super("google.com"), this.addScope("profile");
  }
  static credential(e2, t2) {
    return OAuthCredential._fromParams({ providerId: GoogleAuthProvider.PROVIDER_ID, signInMethod: GoogleAuthProvider.GOOGLE_SIGN_IN_METHOD, idToken: e2, accessToken: t2 });
  }
  static credentialFromResult(e2) {
    return GoogleAuthProvider.credentialFromTaggedObject(e2);
  }
  static credentialFromError(e2) {
    return GoogleAuthProvider.credentialFromTaggedObject(e2.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e2 }) {
    if (!e2) return null;
    const { oauthIdToken: t2, oauthAccessToken: r2 } = e2;
    if (!t2 && !r2) return null;
    try {
      return GoogleAuthProvider.credential(t2, r2);
    } catch {
      return null;
    }
  }
}
GoogleAuthProvider.GOOGLE_SIGN_IN_METHOD = "google.com", GoogleAuthProvider.PROVIDER_ID = "google.com";
class GithubAuthProvider extends BaseOAuthProvider {
  constructor() {
    super("github.com");
  }
  static credential(e2) {
    return OAuthCredential._fromParams({ providerId: GithubAuthProvider.PROVIDER_ID, signInMethod: GithubAuthProvider.GITHUB_SIGN_IN_METHOD, accessToken: e2 });
  }
  static credentialFromResult(e2) {
    return GithubAuthProvider.credentialFromTaggedObject(e2);
  }
  static credentialFromError(e2) {
    return GithubAuthProvider.credentialFromTaggedObject(e2.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e2 }) {
    if (!e2 || !("oauthAccessToken" in e2)) return null;
    if (!e2.oauthAccessToken) return null;
    try {
      return GithubAuthProvider.credential(e2.oauthAccessToken);
    } catch {
      return null;
    }
  }
}
GithubAuthProvider.GITHUB_SIGN_IN_METHOD = "github.com", GithubAuthProvider.PROVIDER_ID = "github.com";
class SAMLAuthCredential extends AuthCredential {
  constructor(e2, t2) {
    super(e2, e2), this.pendingToken = t2;
  }
  _getIdTokenResponse(e2) {
    return signInWithIdp(e2, this.buildRequest());
  }
  _linkToIdToken(e2, t2) {
    const r2 = this.buildRequest();
    return r2.idToken = t2, signInWithIdp(e2, r2);
  }
  _getReauthenticationResolver(e2) {
    const t2 = this.buildRequest();
    return t2.autoCreate = false, signInWithIdp(e2, t2);
  }
  toJSON() {
    return { signInMethod: this.signInMethod, providerId: this.providerId, pendingToken: this.pendingToken };
  }
  static fromJSON(e2) {
    const t2 = "string" == typeof e2 ? JSON.parse(e2) : e2, { providerId: r2, signInMethod: n2, pendingToken: i2 } = t2;
    return r2 && n2 && i2 && r2 === n2 ? new SAMLAuthCredential(r2, i2) : null;
  }
  static _create(e2, t2) {
    return new SAMLAuthCredential(e2, t2);
  }
  buildRequest() {
    return { requestUri: "http://localhost", returnSecureToken: true, pendingToken: this.pendingToken };
  }
}
class SAMLAuthProvider extends FederatedAuthProvider {
  constructor(e2) {
    _assert(e2.startsWith("saml."), "argument-error"), super(e2);
  }
  static credentialFromResult(e2) {
    return SAMLAuthProvider.samlCredentialFromTaggedObject(e2);
  }
  static credentialFromError(e2) {
    return SAMLAuthProvider.samlCredentialFromTaggedObject(e2.customData || {});
  }
  static credentialFromJSON(e2) {
    const t2 = SAMLAuthCredential.fromJSON(e2);
    return _assert(t2, "argument-error"), t2;
  }
  static samlCredentialFromTaggedObject({ _tokenResponse: e2 }) {
    if (!e2) return null;
    const { pendingToken: t2, providerId: r2 } = e2;
    if (!t2 || !r2) return null;
    try {
      return SAMLAuthCredential._create(r2, t2);
    } catch (e3) {
      return null;
    }
  }
}
class TwitterAuthProvider extends BaseOAuthProvider {
  constructor() {
    super("twitter.com");
  }
  static credential(e2, t2) {
    return OAuthCredential._fromParams({ providerId: TwitterAuthProvider.PROVIDER_ID, signInMethod: TwitterAuthProvider.TWITTER_SIGN_IN_METHOD, oauthToken: e2, oauthTokenSecret: t2 });
  }
  static credentialFromResult(e2) {
    return TwitterAuthProvider.credentialFromTaggedObject(e2);
  }
  static credentialFromError(e2) {
    return TwitterAuthProvider.credentialFromTaggedObject(e2.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e2 }) {
    if (!e2) return null;
    const { oauthAccessToken: t2, oauthTokenSecret: r2 } = e2;
    if (!t2 || !r2) return null;
    try {
      return TwitterAuthProvider.credential(t2, r2);
    } catch {
      return null;
    }
  }
}
async function signUp(e2, t2) {
  return _performSignInRequest(e2, "POST", "/v1/accounts:signUp", _addTidIfNecessary(e2, t2));
}
TwitterAuthProvider.TWITTER_SIGN_IN_METHOD = "twitter.com", TwitterAuthProvider.PROVIDER_ID = "twitter.com";
class UserCredentialImpl {
  constructor(e2) {
    this.user = e2.user, this.providerId = e2.providerId, this._tokenResponse = e2._tokenResponse, this.operationType = e2.operationType;
  }
  static async _fromIdTokenResponse(e2, t2, r2, n2 = false) {
    const i2 = await UserImpl._fromIdTokenResponse(e2, r2, n2), s2 = providerIdForResponse(r2);
    return new UserCredentialImpl({ user: i2, providerId: s2, _tokenResponse: r2, operationType: t2 });
  }
  static async _forOperation(e2, t2, r2) {
    await e2._updateTokensIfNecessary(r2, true);
    const n2 = providerIdForResponse(r2);
    return new UserCredentialImpl({ user: e2, providerId: n2, _tokenResponse: r2, operationType: t2 });
  }
}
function providerIdForResponse(e2) {
  return e2.providerId ? e2.providerId : "phoneNumber" in e2 ? "phone" : null;
}
async function signInAnonymously(e2) {
  var _a;
  if (n(e2.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(e2));
  const t2 = _castAuth(e2);
  if (await t2._initializationPromise, (_a = t2.currentUser) == null ? void 0 : _a.isAnonymous) return new UserCredentialImpl({ user: t2.currentUser, providerId: null, operationType: "signIn" });
  const r2 = await signUp(t2, { returnSecureToken: true }), i2 = await UserCredentialImpl._fromIdTokenResponse(t2, "signIn", r2, true);
  return await t2._updateCurrentUser(i2.user), i2;
}
class MultiFactorError extends FirebaseError {
  constructor(e2, t2, r2, n2) {
    var _a;
    super(t2.code, t2.message), this.operationType = r2, this.user = n2, Object.setPrototypeOf(this, MultiFactorError.prototype), this.customData = { appName: e2.name, tenantId: (_a = e2.tenantId) != null ? _a : void 0, _serverResponse: t2.customData._serverResponse, operationType: r2 };
  }
  static _fromErrorAndOperation(e2, t2, r2, n2) {
    return new MultiFactorError(e2, t2, r2, n2);
  }
}
function _processCredentialSavingMfaContextIfNecessary(e2, t2, r2, n2) {
  return ("reauthenticate" === t2 ? r2._getReauthenticationResolver(e2) : r2._getIdTokenResponse(e2)).catch((r3) => {
    if ("auth/multi-factor-auth-required" === r3.code) throw MultiFactorError._fromErrorAndOperation(e2, r3, t2, n2);
    throw r3;
  });
}
function providerDataAsNames(e2) {
  return new Set(e2.map(({ providerId: e3 }) => e3).filter((e3) => !!e3));
}
async function unlink(e2, t2) {
  const r2 = getModularInstance(e2);
  await _assertLinkedStatus(true, r2, t2);
  const { providerUserInfo: n2 } = await (async function deleteLinkedAccounts(e3, t3) {
    return _performApiRequest(e3, "POST", "/v1/accounts:update", t3);
  })(r2.auth, { idToken: await r2.getIdToken(), deleteProvider: [t2] }), i2 = providerDataAsNames(n2 || []);
  return r2.providerData = r2.providerData.filter((e3) => i2.has(e3.providerId)), i2.has("phone") || (r2.phoneNumber = null), await r2.auth._persistUserIfCurrent(r2), r2;
}
async function _link$1(e2, t2, r2 = false) {
  const n2 = await _logoutIfInvalidated(e2, t2._linkToIdToken(e2.auth, await e2.getIdToken()), r2);
  return UserCredentialImpl._forOperation(e2, "link", n2);
}
async function _assertLinkedStatus(e2, t2, r2) {
  await _reloadWithoutSaving(t2);
  const n2 = false === e2 ? "provider-already-linked" : "no-such-provider";
  _assert(providerDataAsNames(t2.providerData).has(r2) === e2, t2.auth, n2);
}
async function _reauthenticate(e2, t2, r2 = false) {
  const { auth: i2 } = e2;
  if (n(i2.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(i2));
  const s2 = "reauthenticate";
  try {
    const n2 = await _logoutIfInvalidated(e2, _processCredentialSavingMfaContextIfNecessary(i2, s2, t2, e2), r2);
    _assert(n2.idToken, i2, "internal-error");
    const o2 = _parseToken(n2.idToken);
    _assert(o2, i2, "internal-error");
    const { sub: a2 } = o2;
    return _assert(e2.uid === a2, i2, "user-mismatch"), UserCredentialImpl._forOperation(e2, s2, n2);
  } catch (e3) {
    throw "auth/user-not-found" === (e3 == null ? void 0 : e3.code) && _fail(i2, "user-mismatch"), e3;
  }
}
async function _signInWithCredential(e2, t2, r2 = false) {
  if (n(e2.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(e2));
  const i2 = "signIn", s2 = await _processCredentialSavingMfaContextIfNecessary(e2, i2, t2), o2 = await UserCredentialImpl._fromIdTokenResponse(e2, i2, s2);
  return r2 || await e2._updateCurrentUser(o2.user), o2;
}
async function signInWithCredential(e2, t2) {
  return _signInWithCredential(_castAuth(e2), t2);
}
async function linkWithCredential(e2, t2) {
  const r2 = getModularInstance(e2);
  return await _assertLinkedStatus(false, r2, t2.providerId), _link$1(r2, t2);
}
async function reauthenticateWithCredential(e2, t2) {
  return _reauthenticate(getModularInstance(e2), t2);
}
async function signInWithCustomToken(e2, t2) {
  if (n(e2.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(e2));
  const r2 = _castAuth(e2), i2 = await (async function signInWithCustomToken$1(e3, t3) {
    return _performSignInRequest(e3, "POST", "/v1/accounts:signInWithCustomToken", _addTidIfNecessary(e3, t3));
  })(r2, { token: t2, returnSecureToken: true }), s2 = await UserCredentialImpl._fromIdTokenResponse(r2, "signIn", i2);
  return await r2._updateCurrentUser(s2.user), s2;
}
class MultiFactorInfoImpl {
  constructor(e2, t2) {
    this.factorId = e2, this.uid = t2.mfaEnrollmentId, this.enrollmentTime = new Date(t2.enrolledAt).toUTCString(), this.displayName = t2.displayName;
  }
  static _fromServerResponse(e2, t2) {
    return "phoneInfo" in t2 ? PhoneMultiFactorInfoImpl._fromServerResponse(e2, t2) : "totpInfo" in t2 ? TotpMultiFactorInfoImpl._fromServerResponse(e2, t2) : _fail(e2, "internal-error");
  }
}
class PhoneMultiFactorInfoImpl extends MultiFactorInfoImpl {
  constructor(e2) {
    super("phone", e2), this.phoneNumber = e2.phoneInfo;
  }
  static _fromServerResponse(e2, t2) {
    return new PhoneMultiFactorInfoImpl(t2);
  }
}
class TotpMultiFactorInfoImpl extends MultiFactorInfoImpl {
  constructor(e2) {
    super("totp", e2);
  }
  static _fromServerResponse(e2, t2) {
    return new TotpMultiFactorInfoImpl(t2);
  }
}
function _setActionCodeSettingsOnRequest(e2, t2, r2) {
  var _a;
  _assert(((_a = r2.url) == null ? void 0 : _a.length) > 0, e2, "invalid-continue-uri"), _assert(void 0 === r2.dynamicLinkDomain || r2.dynamicLinkDomain.length > 0, e2, "invalid-dynamic-link-domain"), _assert(void 0 === r2.linkDomain || r2.linkDomain.length > 0, e2, "invalid-hosting-link-domain"), t2.continueUrl = r2.url, t2.dynamicLinkDomain = r2.dynamicLinkDomain, t2.linkDomain = r2.linkDomain, t2.canHandleCodeInApp = r2.handleCodeInApp, r2.iOS && (_assert(r2.iOS.bundleId.length > 0, e2, "missing-ios-bundle-id"), t2.iOSBundleId = r2.iOS.bundleId), r2.android && (_assert(r2.android.packageName.length > 0, e2, "missing-android-pkg-name"), t2.androidInstallApp = r2.android.installApp, t2.androidMinimumVersionCode = r2.android.minimumVersion, t2.androidPackageName = r2.android.packageName);
}
async function recachePasswordPolicy(e2) {
  const t2 = _castAuth(e2);
  t2._getPasswordPolicyInternal() && await t2._updatePasswordPolicy();
}
async function sendPasswordResetEmail(e2, t2, r2) {
  const n2 = _castAuth(e2), i2 = { requestType: "PASSWORD_RESET", email: t2, clientType: "CLIENT_TYPE_WEB" };
  r2 && _setActionCodeSettingsOnRequest(n2, i2, r2), await handleRecaptchaFlow(n2, i2, "getOobCode", sendPasswordResetEmail$1, "EMAIL_PASSWORD_PROVIDER");
}
async function confirmPasswordReset(e2, t2, r2) {
  await resetPassword(getModularInstance(e2), { oobCode: t2, newPassword: r2 }).catch(async (t3) => {
    throw "auth/password-does-not-meet-requirements" === t3.code && recachePasswordPolicy(e2), t3;
  });
}
async function applyActionCode(e2, t2) {
  await (async function applyActionCode$1(e3, t3) {
    return _performApiRequest(e3, "POST", "/v1/accounts:update", _addTidIfNecessary(e3, t3));
  })(getModularInstance(e2), { oobCode: t2 });
}
async function checkActionCode(e2, t2) {
  const r2 = getModularInstance(e2), n2 = await resetPassword(r2, { oobCode: t2 }), i2 = n2.requestType;
  switch (_assert(i2, r2, "internal-error"), i2) {
    case "EMAIL_SIGNIN":
      break;
    case "VERIFY_AND_CHANGE_EMAIL":
      _assert(n2.newEmail, r2, "internal-error");
      break;
    case "REVERT_SECOND_FACTOR_ADDITION":
      _assert(n2.mfaInfo, r2, "internal-error");
    default:
      _assert(n2.email, r2, "internal-error");
  }
  let s2 = null;
  return n2.mfaInfo && (s2 = MultiFactorInfoImpl._fromServerResponse(_castAuth(r2), n2.mfaInfo)), { data: { email: ("VERIFY_AND_CHANGE_EMAIL" === n2.requestType ? n2.newEmail : n2.email) || null, previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === n2.requestType ? n2.email : n2.newEmail) || null, multiFactorInfo: s2 }, operation: i2 };
}
async function verifyPasswordResetCode(e2, t2) {
  const { data: r2 } = await checkActionCode(getModularInstance(e2), t2);
  return r2.email;
}
async function createUserWithEmailAndPassword(e2, t2, r2) {
  if (n(e2.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(e2));
  const i2 = _castAuth(e2), s2 = handleRecaptchaFlow(i2, { returnSecureToken: true, email: t2, password: r2, clientType: "CLIENT_TYPE_WEB" }, "signUpPassword", signUp, "EMAIL_PASSWORD_PROVIDER"), o2 = await s2.catch((t3) => {
    throw "auth/password-does-not-meet-requirements" === t3.code && recachePasswordPolicy(e2), t3;
  }), a2 = await UserCredentialImpl._fromIdTokenResponse(i2, "signIn", o2);
  return await i2._updateCurrentUser(a2.user), a2;
}
function signInWithEmailAndPassword(e2, t2, r2) {
  return n(e2.app) ? Promise.reject(_serverAppCurrentUserOperationNotSupportedError(e2)) : signInWithCredential(getModularInstance(e2), EmailAuthProvider.credential(t2, r2)).catch(async (t3) => {
    throw "auth/password-does-not-meet-requirements" === t3.code && recachePasswordPolicy(e2), t3;
  });
}
async function sendSignInLinkToEmail(e2, t2, r2) {
  const n2 = _castAuth(e2), i2 = { requestType: "EMAIL_SIGNIN", email: t2, clientType: "CLIENT_TYPE_WEB" };
  !(function setActionCodeSettings(e3, t3) {
    _assert(t3.handleCodeInApp, n2, "argument-error"), t3 && _setActionCodeSettingsOnRequest(n2, e3, t3);
  })(i2, r2), await handleRecaptchaFlow(n2, i2, "getOobCode", sendSignInLinkToEmail$1, "EMAIL_PASSWORD_PROVIDER");
}
function isSignInWithEmailLink(e2, t2) {
  const r2 = ActionCodeURL.parseLink(t2);
  return "EMAIL_SIGNIN" === (r2 == null ? void 0 : r2.operation);
}
async function signInWithEmailLink(e2, t2, r2) {
  if (n(e2.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(e2));
  const i2 = getModularInstance(e2), s2 = EmailAuthProvider.credentialWithLink(t2, r2 || _getCurrentUrl());
  return _assert(s2._tenantId === (i2.tenantId || null), i2, "tenant-id-mismatch"), signInWithCredential(i2, s2);
}
async function fetchSignInMethodsForEmail(e2, t2) {
  const r2 = { identifier: t2, continueUri: _isHttpOrHttps() ? _getCurrentUrl() : "http://localhost" }, { signinMethods: n2 } = await (async function createAuthUri(e3, t3) {
    return _performApiRequest(e3, "POST", "/v1/accounts:createAuthUri", _addTidIfNecessary(e3, t3));
  })(getModularInstance(e2), r2);
  return n2 || [];
}
async function sendEmailVerification(e2, t2) {
  const r2 = getModularInstance(e2), n2 = { requestType: "VERIFY_EMAIL", idToken: await e2.getIdToken() };
  t2 && _setActionCodeSettingsOnRequest(r2.auth, n2, t2);
  const { email: i2 } = await (async function sendEmailVerification$1(e3, t3) {
    return sendOobCode(e3, t3);
  })(r2.auth, n2);
  i2 !== e2.email && await e2.reload();
}
async function verifyBeforeUpdateEmail(e2, t2, r2) {
  const n2 = getModularInstance(e2), i2 = { requestType: "VERIFY_AND_CHANGE_EMAIL", idToken: await e2.getIdToken(), newEmail: t2 };
  r2 && _setActionCodeSettingsOnRequest(n2.auth, i2, r2);
  const { email: s2 } = await (async function verifyAndChangeEmail(e3, t3) {
    return sendOobCode(e3, t3);
  })(n2.auth, i2);
  s2 !== e2.email && await e2.reload();
}
async function updateProfile(e2, t2) {
  const { displayName: r2, photoURL: n2 } = t2;
  if (void 0 === r2 && void 0 === n2) return;
  const i2 = getModularInstance(e2), s2 = { idToken: await i2.getIdToken(), displayName: r2, photoUrl: n2, returnSecureToken: true }, o2 = await _logoutIfInvalidated(i2, (async function updateProfile$1(e3, t3) {
    return _performApiRequest(e3, "POST", "/v1/accounts:update", t3);
  })(i2.auth, s2));
  i2.displayName = o2.displayName || null, i2.photoURL = o2.photoUrl || null;
  const a2 = i2.providerData.find(({ providerId: e3 }) => "password" === e3);
  a2 && (a2.displayName = i2.displayName, a2.photoURL = i2.photoURL), await i2._updateTokensIfNecessary(o2);
}
function updateEmail(e2, t2) {
  const r2 = getModularInstance(e2);
  return n(r2.auth.app) ? Promise.reject(_serverAppCurrentUserOperationNotSupportedError(r2.auth)) : updateEmailOrPassword(r2, t2, null);
}
function updatePassword(e2, t2) {
  return updateEmailOrPassword(getModularInstance(e2), null, t2);
}
async function updateEmailOrPassword(e2, t2, r2) {
  const { auth: n2 } = e2, i2 = { idToken: await e2.getIdToken(), returnSecureToken: true };
  t2 && (i2.email = t2), r2 && (i2.password = r2);
  const s2 = await _logoutIfInvalidated(e2, (async function updateEmailPassword(e3, t3) {
    return _performApiRequest(e3, "POST", "/v1/accounts:update", t3);
  })(n2, i2));
  await e2._updateTokensIfNecessary(s2, true);
}
class GenericAdditionalUserInfo {
  constructor(e2, t2, r2 = {}) {
    this.isNewUser = e2, this.providerId = t2, this.profile = r2;
  }
}
class FederatedAdditionalUserInfoWithUsername extends GenericAdditionalUserInfo {
  constructor(e2, t2, r2, n2) {
    super(e2, t2, r2), this.username = n2;
  }
}
class FacebookAdditionalUserInfo extends GenericAdditionalUserInfo {
  constructor(e2, t2) {
    super(e2, "facebook.com", t2);
  }
}
class GithubAdditionalUserInfo extends FederatedAdditionalUserInfoWithUsername {
  constructor(e2, t2) {
    super(e2, "github.com", t2, "string" == typeof (t2 == null ? void 0 : t2.login) ? t2 == null ? void 0 : t2.login : null);
  }
}
class GoogleAdditionalUserInfo extends GenericAdditionalUserInfo {
  constructor(e2, t2) {
    super(e2, "google.com", t2);
  }
}
class TwitterAdditionalUserInfo extends FederatedAdditionalUserInfoWithUsername {
  constructor(e2, t2, r2) {
    super(e2, "twitter.com", t2, r2);
  }
}
function getAdditionalUserInfo(e2) {
  const { user: t2, _tokenResponse: r2 } = e2;
  return t2.isAnonymous && !r2 ? { providerId: null, isNewUser: false, profile: null } : (function _fromIdTokenResponse(e3) {
    var _a, _b;
    if (!e3) return null;
    const { providerId: t3 } = e3, r3 = e3.rawUserInfo ? JSON.parse(e3.rawUserInfo) : {}, n2 = e3.isNewUser || "identitytoolkit#SignupNewUserResponse" === e3.kind;
    if (!t3 && (e3 == null ? void 0 : e3.idToken)) {
      const t4 = (_b = (_a = _parseToken(e3.idToken)) == null ? void 0 : _a.firebase) == null ? void 0 : _b.sign_in_provider;
      if (t4) return new GenericAdditionalUserInfo(n2, "anonymous" !== t4 && "custom" !== t4 ? t4 : null);
    }
    if (!t3) return null;
    switch (t3) {
      case "facebook.com":
        return new FacebookAdditionalUserInfo(n2, r3);
      case "github.com":
        return new GithubAdditionalUserInfo(n2, r3);
      case "google.com":
        return new GoogleAdditionalUserInfo(n2, r3);
      case "twitter.com":
        return new TwitterAdditionalUserInfo(n2, r3, e3.screenName || null);
      case "custom":
      case "anonymous":
        return new GenericAdditionalUserInfo(n2, null);
      default:
        return new GenericAdditionalUserInfo(n2, t3, r3);
    }
  })(r2);
}
function setPersistence(e2, t2) {
  return getModularInstance(e2).setPersistence(t2);
}
function initializeRecaptchaConfig(e2) {
  return _initializeRecaptchaConfig(e2);
}
async function validatePassword(e2, t2) {
  return _castAuth(e2).validatePassword(t2);
}
function onIdTokenChanged(e2, t2, r2, n2) {
  return getModularInstance(e2).onIdTokenChanged(t2, r2, n2);
}
function beforeAuthStateChanged(e2, t2, r2) {
  return getModularInstance(e2).beforeAuthStateChanged(t2, r2);
}
function onAuthStateChanged(e2, t2, r2, n2) {
  return getModularInstance(e2).onAuthStateChanged(t2, r2, n2);
}
function useDeviceLanguage(e2) {
  getModularInstance(e2).useDeviceLanguage();
}
function updateCurrentUser(e2, t2) {
  return getModularInstance(e2).updateCurrentUser(t2);
}
function signOut(e2) {
  return getModularInstance(e2).signOut();
}
function revokeAccessToken(e2, t2) {
  return _castAuth(e2).revokeAccessToken(t2);
}
async function deleteUser(e2) {
  return getModularInstance(e2).delete();
}
class MultiFactorSessionImpl {
  constructor(e2, t2, r2) {
    this.type = e2, this.credential = t2, this.user = r2;
  }
  static _fromIdtoken(e2, t2) {
    return new MultiFactorSessionImpl("enroll", e2, t2);
  }
  static _fromMfaPendingCredential(e2) {
    return new MultiFactorSessionImpl("signin", e2);
  }
  toJSON() {
    const e2 = "enroll" === this.type ? "idToken" : "pendingCredential";
    return { multiFactorSession: { [e2]: this.credential } };
  }
  static fromJSON(e2) {
    var _a, _b;
    if (e2 == null ? void 0 : e2.multiFactorSession) {
      if ((_a = e2.multiFactorSession) == null ? void 0 : _a.pendingCredential) return MultiFactorSessionImpl._fromMfaPendingCredential(e2.multiFactorSession.pendingCredential);
      if ((_b = e2.multiFactorSession) == null ? void 0 : _b.idToken) return MultiFactorSessionImpl._fromIdtoken(e2.multiFactorSession.idToken);
    }
    return null;
  }
}
class MultiFactorResolverImpl {
  constructor(e2, t2, r2) {
    this.session = e2, this.hints = t2, this.signInResolver = r2;
  }
  static _fromError(e2, t2) {
    const r2 = _castAuth(e2), n2 = t2.customData._serverResponse, i2 = (n2.mfaInfo || []).map((e3) => MultiFactorInfoImpl._fromServerResponse(r2, e3));
    _assert(n2.mfaPendingCredential, r2, "internal-error");
    const s2 = MultiFactorSessionImpl._fromMfaPendingCredential(n2.mfaPendingCredential);
    return new MultiFactorResolverImpl(s2, i2, async (e3) => {
      const i3 = await e3._process(r2, s2);
      delete n2.mfaInfo, delete n2.mfaPendingCredential;
      const o2 = { ...n2, idToken: i3.idToken, refreshToken: i3.refreshToken };
      switch (t2.operationType) {
        case "signIn":
          const e4 = await UserCredentialImpl._fromIdTokenResponse(r2, t2.operationType, o2);
          return await r2._updateCurrentUser(e4.user), e4;
        case "reauthenticate":
          return _assert(t2.user, r2, "internal-error"), UserCredentialImpl._forOperation(t2.user, t2.operationType, o2);
        default:
          _fail(r2, "internal-error");
      }
    });
  }
  async resolveSignIn(e2) {
    const t2 = e2;
    return this.signInResolver(t2);
  }
}
function getMultiFactorResolver(e2, t2) {
  var _a;
  const r2 = getModularInstance(e2), n2 = t2;
  return _assert(t2.customData.operationType, r2, "argument-error"), _assert((_a = n2.customData._serverResponse) == null ? void 0 : _a.mfaPendingCredential, r2, "argument-error"), MultiFactorResolverImpl._fromError(r2, n2);
}
function startEnrollPhoneMfa(e2, t2) {
  return _performApiRequest(e2, "POST", "/v2/accounts/mfaEnrollment:start", _addTidIfNecessary(e2, t2));
}
class MultiFactorUserImpl {
  constructor(e2) {
    this.user = e2, this.enrolledFactors = [], e2._onReload((t2) => {
      t2.mfaInfo && (this.enrolledFactors = t2.mfaInfo.map((t3) => MultiFactorInfoImpl._fromServerResponse(e2.auth, t3)));
    });
  }
  static _fromUser(e2) {
    return new MultiFactorUserImpl(e2);
  }
  async getSession() {
    return MultiFactorSessionImpl._fromIdtoken(await this.user.getIdToken(), this.user);
  }
  async enroll(e2, t2) {
    const r2 = e2, n2 = await this.getSession(), i2 = await _logoutIfInvalidated(this.user, r2._process(this.user.auth, n2, t2));
    return await this.user._updateTokensIfNecessary(i2), this.user.reload();
  }
  async unenroll(e2) {
    const t2 = "string" == typeof e2 ? e2 : e2.uid, r2 = await this.user.getIdToken();
    try {
      const e3 = await _logoutIfInvalidated(this.user, (function withdrawMfa(e4, t3) {
        return _performApiRequest(e4, "POST", "/v2/accounts/mfaEnrollment:withdraw", _addTidIfNecessary(e4, t3));
      })(this.user.auth, { idToken: r2, mfaEnrollmentId: t2 }));
      this.enrolledFactors = this.enrolledFactors.filter(({ uid: e4 }) => e4 !== t2), await this.user._updateTokensIfNecessary(e3), await this.user.reload();
    } catch (e3) {
      throw e3;
    }
  }
}
const F = /* @__PURE__ */ new WeakMap();
function multiFactor(e2) {
  const t2 = getModularInstance(e2);
  return F.has(t2) || F.set(t2, MultiFactorUserImpl._fromUser(t2)), F.get(t2);
}
const V = "__sak";
class BrowserPersistenceClass {
  constructor(e2, t2) {
    this.storageRetriever = e2, this.type = t2;
  }
  _isAvailable() {
    try {
      return this.storage ? (this.storage.setItem(V, "1"), this.storage.removeItem(V), Promise.resolve(true)) : Promise.resolve(false);
    } catch {
      return Promise.resolve(false);
    }
  }
  _set(e2, t2) {
    return this.storage.setItem(e2, JSON.stringify(t2)), Promise.resolve();
  }
  _get(e2) {
    const t2 = this.storage.getItem(e2);
    return Promise.resolve(t2 ? JSON.parse(t2) : null);
  }
  _remove(e2) {
    return this.storage.removeItem(e2), Promise.resolve();
  }
  get storage() {
    return this.storageRetriever();
  }
}
class BrowserLocalPersistence extends BrowserPersistenceClass {
  constructor() {
    super(() => window.localStorage, "LOCAL"), this.boundEventHandler = (e2, t2) => this.onStorageEvent(e2, t2), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.fallbackToPolling = _isMobileBrowser(), this._shouldAllowMigration = true;
  }
  forAllChangedKeys(e2) {
    for (const t2 of Object.keys(this.listeners)) {
      const r2 = this.storage.getItem(t2), n2 = this.localCache[t2];
      r2 !== n2 && e2(t2, n2, r2);
    }
  }
  onStorageEvent(e2, t2 = false) {
    if (!e2.key) return void this.forAllChangedKeys((e3, t3, r3) => {
      this.notifyListeners(e3, r3);
    });
    const r2 = e2.key;
    t2 ? this.detachListener() : this.stopPolling();
    const triggerListeners = () => {
      const e3 = this.storage.getItem(r2);
      (t2 || this.localCache[r2] !== e3) && this.notifyListeners(r2, e3);
    }, n2 = this.storage.getItem(r2);
    _isIE10() && n2 !== e2.newValue && e2.newValue !== e2.oldValue ? setTimeout(triggerListeners, 10) : triggerListeners();
  }
  notifyListeners(e2, t2) {
    this.localCache[e2] = t2;
    const r2 = this.listeners[e2];
    if (r2) for (const e3 of Array.from(r2)) e3(t2 ? JSON.parse(t2) : t2);
  }
  startPolling() {
    this.stopPolling(), this.pollTimer = setInterval(() => {
      this.forAllChangedKeys((e2, t2, r2) => {
        this.onStorageEvent(new StorageEvent("storage", { key: e2, oldValue: t2, newValue: r2 }), true);
      });
    }, 1e3);
  }
  stopPolling() {
    this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null);
  }
  attachListener() {
    window.addEventListener("storage", this.boundEventHandler);
  }
  detachListener() {
    window.removeEventListener("storage", this.boundEventHandler);
  }
  _addListener(e2, t2) {
    0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[e2] || (this.listeners[e2] = /* @__PURE__ */ new Set(), this.localCache[e2] = this.storage.getItem(e2)), this.listeners[e2].add(t2);
  }
  _removeListener(e2, t2) {
    this.listeners[e2] && (this.listeners[e2].delete(t2), 0 === this.listeners[e2].size && delete this.listeners[e2]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling());
  }
  async _set(e2, t2) {
    await super._set(e2, t2), this.localCache[e2] = JSON.stringify(t2);
  }
  async _get(e2) {
    const t2 = await super._get(e2);
    return this.localCache[e2] = JSON.stringify(t2), t2;
  }
  async _remove(e2) {
    await super._remove(e2), delete this.localCache[e2];
  }
}
BrowserLocalPersistence.type = "LOCAL";
const W = BrowserLocalPersistence;
function getDocumentCookie(e2) {
  var _a, _b;
  const t2 = e2.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&"), r2 = RegExp(`${t2}=([^;]+)`);
  return (_b = (_a = document.cookie.match(r2)) == null ? void 0 : _a[1]) != null ? _b : null;
}
function getCookieName(e2) {
  return `${"http:" === window.location.protocol ? "__dev_" : "__HOST-"}FIREBASE_${e2.split(":")[3]}`;
}
class CookiePersistence {
  constructor() {
    this.type = "COOKIE", this.listenerUnsubscribes = /* @__PURE__ */ new Map();
  }
  _getFinalTarget(e2) {
    if (void 0 === typeof window) return e2;
    const t2 = new URL(`${window.location.origin}/__cookies__`);
    return t2.searchParams.set("finalTarget", e2), t2;
  }
  async _isAvailable() {
    var _a;
    return !("boolean" == typeof isSecureContext && !isSecureContext) && ("undefined" != typeof navigator && "undefined" != typeof document && ((_a = navigator.cookieEnabled) != null ? _a : true));
  }
  async _set(e2, t2) {
  }
  async _get(e2) {
    if (!this._isAvailable()) return null;
    const t2 = getCookieName(e2);
    if (window.cookieStore) {
      const e3 = await window.cookieStore.get(t2);
      return e3 == null ? void 0 : e3.value;
    }
    return getDocumentCookie(t2);
  }
  async _remove(e2) {
    if (!this._isAvailable()) return;
    if (!await this._get(e2)) return;
    const t2 = getCookieName(e2);
    document.cookie = `${t2}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`, await fetch("/__cookies__", { method: "DELETE" }).catch(() => {
    });
  }
  _addListener(e2, t2) {
    if (!this._isAvailable()) return;
    const r2 = getCookieName(e2);
    if (window.cookieStore) {
      const cb = (e3) => {
        const n3 = e3.changed.find((e4) => e4.name === r2);
        n3 && t2(n3.value);
        e3.deleted.find((e4) => e4.name === r2) && t2(null);
      }, unsubscribe = () => window.cookieStore.removeEventListener("change", cb);
      return this.listenerUnsubscribes.set(t2, unsubscribe), window.cookieStore.addEventListener("change", cb);
    }
    let n2 = getDocumentCookie(r2);
    const i2 = setInterval(() => {
      const e3 = getDocumentCookie(r2);
      e3 !== n2 && (t2(e3), n2 = e3);
    }, 1e3);
    this.listenerUnsubscribes.set(t2, () => clearInterval(i2));
  }
  _removeListener(e2, t2) {
    const r2 = this.listenerUnsubscribes.get(t2);
    r2 && (r2(), this.listenerUnsubscribes.delete(t2));
  }
}
CookiePersistence.type = "COOKIE";
const x = CookiePersistence;
class BrowserSessionPersistence extends BrowserPersistenceClass {
  constructor() {
    super(() => window.sessionStorage, "SESSION");
  }
  _addListener(e2, t2) {
  }
  _removeListener(e2, t2) {
  }
}
BrowserSessionPersistence.type = "SESSION";
const H = BrowserSessionPersistence;
class Receiver {
  constructor(e2) {
    this.eventTarget = e2, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this);
  }
  static _getInstance(e2) {
    const t2 = this.receivers.find((t3) => t3.isListeningto(e2));
    if (t2) return t2;
    const r2 = new Receiver(e2);
    return this.receivers.push(r2), r2;
  }
  isListeningto(e2) {
    return this.eventTarget === e2;
  }
  async handleEvent(e2) {
    const t2 = e2, { eventId: r2, eventType: n2, data: i2 } = t2.data, s2 = this.handlersMap[n2];
    if (!(s2 == null ? void 0 : s2.size)) return;
    t2.ports[0].postMessage({ status: "ack", eventId: r2, eventType: n2 });
    const o2 = Array.from(s2).map(async (e3) => e3(t2.origin, i2)), a2 = await (function _allSettled(e3) {
      return Promise.all(e3.map(async (e4) => {
        try {
          return { fulfilled: true, value: await e4 };
        } catch (e5) {
          return { fulfilled: false, reason: e5 };
        }
      }));
    })(o2);
    t2.ports[0].postMessage({ status: "done", eventId: r2, eventType: n2, response: a2 });
  }
  _subscribe(e2, t2) {
    0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[e2] || (this.handlersMap[e2] = /* @__PURE__ */ new Set()), this.handlersMap[e2].add(t2);
  }
  _unsubscribe(e2, t2) {
    this.handlersMap[e2] && t2 && this.handlersMap[e2].delete(t2), t2 && 0 !== this.handlersMap[e2].size || delete this.handlersMap[e2], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler);
  }
}
function _generateEventId(e2 = "", t2 = 10) {
  let r2 = "";
  for (let e3 = 0; e3 < t2; e3++) r2 += Math.floor(10 * Math.random());
  return e2 + r2;
}
Receiver.receivers = [];
class Sender {
  constructor(e2) {
    this.target = e2, this.handlers = /* @__PURE__ */ new Set();
  }
  removeMessageHandler(e2) {
    e2.messageChannel && (e2.messageChannel.port1.removeEventListener("message", e2.onMessage), e2.messageChannel.port1.close()), this.handlers.delete(e2);
  }
  async _send(e2, t2, r2 = 50) {
    const n2 = "undefined" != typeof MessageChannel ? new MessageChannel() : null;
    if (!n2) throw new Error("connection_unavailable");
    let i2, s2;
    return new Promise((o2, a2) => {
      const c2 = _generateEventId("", 20);
      n2.port1.start();
      const u2 = setTimeout(() => {
        a2(new Error("unsupported_event"));
      }, r2);
      s2 = { messageChannel: n2, onMessage(e3) {
        const t3 = e3;
        if (t3.data.eventId === c2) switch (t3.data.status) {
          case "ack":
            clearTimeout(u2), i2 = setTimeout(() => {
              a2(new Error("timeout"));
            }, 3e3);
            break;
          case "done":
            clearTimeout(i2), o2(t3.data.response);
            break;
          default:
            clearTimeout(u2), clearTimeout(i2), a2(new Error("invalid_response"));
        }
      } }, this.handlers.add(s2), n2.port1.addEventListener("message", s2.onMessage), this.target.postMessage({ eventType: e2, eventId: c2, data: t2 }, [n2.port2]);
    }).finally(() => {
      s2 && this.removeMessageHandler(s2);
    });
  }
}
function _window() {
  return window;
}
function _isWorker() {
  return void 0 !== _window().WorkerGlobalScope && "function" == typeof _window().importScripts;
}
const j = "firebaseLocalStorageDb", q = "firebaseLocalStorage", B = "fbase_key", G = "firebase:auth:idb", z = 2500, $ = "DB_TIMEOUT";
class DBPromise {
  constructor(e2) {
    this.request = e2;
  }
  toPromise(e2 = 2500) {
    return new Promise((t2, r2) => {
      let n2 = false;
      const i2 = setTimeout(() => {
        var _a;
        if (!n2) {
          n2 = true;
          try {
            (_a = this.request.transaction) == null ? void 0 : _a.abort();
          } catch {
          }
          r2(new Error($));
        }
      }, e2);
      this.request.addEventListener("success", () => {
        n2 || (n2 = true, clearTimeout(i2), t2(this.request.result));
      }), this.request.addEventListener("error", () => {
        n2 || (n2 = true, clearTimeout(i2), r2(this.request.error));
      });
    });
  }
}
function getObjectStore(e2, t2) {
  return e2.transaction([q], t2 ? "readwrite" : "readonly").objectStore(q);
}
function _openDatabase() {
  const e2 = indexedDB.open(j, 1);
  return new Promise((t2, r2) => {
    let n2 = false;
    const i2 = setTimeout(() => {
      n2 || (n2 = true, r2(new Error($)));
    }, z);
    e2.addEventListener("error", () => {
      n2 || (n2 = true, clearTimeout(i2), r2(e2.error));
    }), e2.addEventListener("upgradeneeded", () => {
      const t3 = e2.result;
      try {
        t3.createObjectStore(q, { keyPath: B });
      } catch (e3) {
        n2 || (n2 = true, clearTimeout(i2), r2(e3));
      }
    }), e2.addEventListener("success", async () => {
      const s2 = e2.result;
      if (n2) s2.close();
      else if (clearTimeout(i2), s2.objectStoreNames.contains(q)) n2 = true, t2(s2);
      else {
        s2.close();
        try {
          await (function _deleteDatabase() {
            const e4 = indexedDB.deleteDatabase(j);
            return new DBPromise(e4).toPromise();
          })();
          const e3 = await _openDatabase();
          n2 = true, t2(e3);
        } catch (e3) {
          n2 || (n2 = true, r2(e3));
        }
      }
    });
  });
}
function hasValueChanged(e2, t2) {
  if (void 0 === e2) return true;
  try {
    return JSON.stringify(e2.value) !== JSON.stringify(t2);
  } catch {
    return true;
  }
}
function mutateObjectAndDetectChange(e2, t2, r2, n2 = 2500) {
  const i2 = e2.transaction([q], "readwrite"), s2 = i2.objectStore(q);
  return new Promise((e3, o2) => {
    let a2 = false, c2 = false, u2 = { changed: true, skipped: false, existingValue: null };
    const d2 = setTimeout(() => {
      if (!a2) {
        a2 = true;
        try {
          i2.abort();
        } catch {
        }
        o2(new Error($));
      }
    }, n2), fail = (e4) => {
      a2 || (a2 = true, clearTimeout(d2), o2(e4));
    };
    try {
      i2.addEventListener("complete", () => {
        var t3;
        c2 && (t3 = u2, a2 || (a2 = true, clearTimeout(d2), e3(t3)));
      }), i2.addEventListener("error", () => {
        var _a;
        return fail((_a = i2.error) != null ? _a : new Error("IndexedDB transaction error"));
      }), i2.addEventListener("abort", () => fail((function createTransactionAbortError(e4) {
        return e4.error ? e4.error : "function" == typeof DOMException ? new DOMException("Transaction aborted", "AbortError") : new Error("Transaction aborted");
      })(i2)));
      const n3 = s2.get(t2);
      n3.addEventListener("error", () => fail(n3.error)), n3.addEventListener("success", () => {
        var _a;
        if (!a2) try {
          const e4 = n3.result, t3 = (_a = e4 == null ? void 0 : e4.value) != null ? _a : null, { request: i3, changed: o3 } = r2(s2, e4);
          if (!i3) return u2 = { changed: false, skipped: true, existingValue: t3 }, void (c2 = true);
          u2 = { changed: o3, skipped: false, existingValue: t3 }, i3.addEventListener("error", () => fail(i3.error)), i3.addEventListener("success", () => {
            c2 = true;
          });
        } catch (e4) {
          try {
            i2.abort();
          } catch {
          }
          fail(e4);
        }
      });
    } catch (e4) {
      fail(e4);
    }
  });
}
class IndexedDBLocalPersistence {
  resumeSync() {
    this.isClosing = false, Object.keys(this.listeners).length > 0 && (this.startSync(), this.schedulePoll());
  }
  registerLifecycleListeners() {
    "undefined" != typeof window && "function" == typeof window.addEventListener && (window.addEventListener("pagehide", this.onPageHide), window.addEventListener("pageshow", this.onPageShow), window.addEventListener("focus", this.onFocus)), "undefined" != typeof document && "function" == typeof document.addEventListener && document.addEventListener("visibilitychange", this.onVisibilityChange);
  }
  unregisterLifecycleListeners() {
    "undefined" != typeof window && "function" == typeof window.removeEventListener && (window.removeEventListener("pagehide", this.onPageHide), window.removeEventListener("pageshow", this.onPageShow), window.removeEventListener("focus", this.onFocus)), "undefined" != typeof document && "function" == typeof document.removeEventListener && document.removeEventListener("visibilitychange", this.onVisibilityChange);
  }
  constructor() {
    this.type = "LOCAL", this.dbPromise = null, this._shouldAllowMigration = true, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.broadcastChannel = null, this.activePollPromise = null, this.pollQueued = false, this.pollPendingAfterWrite = false, this.pollGeneration = 0, this.isClosing = false, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = false, this.activeServiceWorker = null, this.onPageHide = () => {
      this.isClosing = true, this.stopSync(), this.dbPromise && (this.dbPromise.then((e2) => e2.close()).catch(() => {
      }), this.dbPromise = null);
    }, this.onPageShow = () => {
      this.isClosing && this.resumeSync();
    }, this.onVisibilityChange = () => {
      "undefined" != typeof document && "visible" === document.visibilityState && Object.keys(this.listeners).length > 0 && (this.isClosing ? this.resumeSync() : this.broadcastChannel && this.schedulePoll());
    }, this.onFocus = () => {
      !this.isClosing && this.broadcastChannel && !this.activePollPromise && Object.keys(this.listeners).length > 0 && this.schedulePoll();
    }, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then(() => {
    }, () => {
    });
  }
  async _openDb() {
    if (this.dbPromise) return this.dbPromise;
    const e2 = _openDatabase();
    return this.dbPromise = e2, e2.catch(() => {
      this.dbPromise === e2 && (this.dbPromise = null);
    }), e2;
  }
  async _withRetries(e2, t2 = () => true) {
    let r2 = 0;
    for (; ; ) {
      if (!t2()) return;
      let n2, i2 = null;
      try {
        const r3 = this._openDb();
        if (i2 = this.dbPromise, n2 = await r3, !t2()) return;
        return await e2(n2);
      } catch (e3) {
        if (n2) n2.close(), i2 && this.dbPromise === i2 && (this.dbPromise = null);
        else if (this.dbPromise && this.dbPromise === i2) {
          const e4 = this.dbPromise;
          this.dbPromise = null;
          try {
            (await e4).close();
          } catch {
          }
        }
        if (e3 instanceof Error && e3.message === $ || !t2() || r2++ > 3) throw e3;
      }
    }
  }
  async initializeServiceWorkerMessaging() {
    return _isWorker() ? this.initializeReceiver() : this.initializeSender();
  }
  async initializeReceiver() {
    this.receiver = Receiver._getInstance((function _getWorkerGlobalScope() {
      return _isWorker() ? self : null;
    })()), this.receiver._subscribe("keyChanged", async (e2, t2) => ({ keyProcessed: (await this._poll()).includes(t2.key) })), this.receiver._subscribe("ping", async (e2, t2) => ["keyChanged"]);
  }
  async initializeSender() {
    var _a, _b;
    if (this.activeServiceWorker = await (async function _getActiveServiceWorker() {
      if (!(navigator == null ? void 0 : navigator.serviceWorker)) return null;
      try {
        return (await navigator.serviceWorker.ready).active;
      } catch {
        return null;
      }
    })(), !this.activeServiceWorker) return;
    this.sender = new Sender(this.activeServiceWorker);
    const e2 = await this.sender._send("ping", {}, 800);
    e2 && ((_a = e2[0]) == null ? void 0 : _a.fulfilled) && ((_b = e2[0]) == null ? void 0 : _b.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = true);
  }
  async notifyServiceWorker(e2) {
    if (this.sender && this.activeServiceWorker && (function _getServiceWorkerController() {
      var _a;
      return ((_a = navigator == null ? void 0 : navigator.serviceWorker) == null ? void 0 : _a.controller) || null;
    })() === this.activeServiceWorker) try {
      await this.sender._send("keyChanged", { key: e2 }, this.serviceWorkerReceiverAvailable ? 800 : 50);
    } catch {
    }
  }
  async _probeAvailability() {
    try {
      return "undefined" != typeof indexedDB && indexedDB ? (await this._withRetries(async (e2) => {
        await (async function _putObject(e3, t2, r2, n2 = 2500) {
          const i2 = getObjectStore(e3, true).put({ [B]: t2, value: r2 });
          return new DBPromise(i2).toPromise(n2);
        })(e2, V, "1", 800), await (function _deleteObject(e3, t2, r2 = 2500) {
          const n2 = getObjectStore(e3, true).delete(t2);
          return new DBPromise(n2).toPromise(r2);
        })(e2, V, 800);
      }), { available: true, timedOut: false }) : { available: false, timedOut: false };
    } catch (e2) {
      return { available: false, timedOut: e2 instanceof Error && e2.message === $ };
    }
  }
  async _isAvailable() {
    const { available: e2 } = await this._probeAvailability();
    return e2;
  }
  async _withPendingWrite(e2) {
    this.pendingWrites++;
    try {
      return await e2();
    } finally {
      this.pendingWrites--, 0 === this.pendingWrites && this.pollPendingAfterWrite && (this.pollPendingAfterWrite = false, !this.isClosing && Object.keys(this.listeners).length > 0 && this.schedulePoll());
    }
  }
  async _set(e2, t2) {
    return (await this._withPendingWrite(async () => {
      const r2 = await this._withRetries((r3) => mutateObjectAndDetectChange(r3, e2, (r4, n2) => ({ changed: hasValueChanged(n2, t2), request: r4.put({ [B]: e2, value: t2 }) })));
      return this.localCache[e2] = t2, r2;
    })).changed && this.notifyBroadcastChannel(e2), this.notifyServiceWorker(e2);
  }
  async _setIf(e2, t2, r2) {
    const n2 = await this._withPendingWrite(async () => {
      const n3 = await this._withRetries((n4) => mutateObjectAndDetectChange(n4, e2, (n5, i2) => {
        var _a;
        return r2((_a = i2 == null ? void 0 : i2.value) != null ? _a : null) ? { changed: hasValueChanged(i2, t2), request: n5.put({ [B]: e2, value: t2 }) } : { request: null, changed: false };
      }));
      return this.localCache[e2] = n3.skipped ? n3.existingValue : t2, n3;
    });
    return n2.skipped ? { persisted: false, existingValue: n2.existingValue } : (n2.changed && this.notifyBroadcastChannel(e2), await this.notifyServiceWorker(e2), { persisted: true });
  }
  async _get(e2) {
    try {
      const t2 = await this._withRetries((t3) => (async function getObject(e3, t4) {
        const r2 = getObjectStore(e3, false).get(t4), n2 = await new DBPromise(r2).toPromise();
        return void 0 === n2 ? null : n2.value;
      })(t3, e2));
      return this.localCache[e2] = t2, t2;
    } catch (t2) {
      if (t2 instanceof Error && t2.message === $ && Object.prototype.hasOwnProperty.call(this.localCache, e2)) return this.localCache[e2];
      throw t2;
    }
  }
  async _remove(e2) {
    return (await this._withPendingWrite(async () => {
      const t2 = await this._withRetries((t3) => mutateObjectAndDetectChange(t3, e2, (t4, r2) => ({ changed: void 0 !== r2, request: t4.delete(e2) })));
      return delete this.localCache[e2], t2;
    })).changed && this.notifyBroadcastChannel(e2), this.notifyServiceWorker(e2);
  }
  async _poll() {
    if (this.isClosing) return [];
    if (0 !== this.pendingWrites) return this.pollPendingAfterWrite = true, [];
    const e2 = this.pollGeneration;
    try {
      const t2 = await this._withRetries((e3) => {
        const t3 = getObjectStore(e3, false).getAll();
        return new DBPromise(t3).toPromise();
      }, () => !this.isClosing && e2 === this.pollGeneration);
      if (this.isClosing || e2 !== this.pollGeneration) return [];
      if (!t2) return [];
      if (0 !== this.pendingWrites) return this.pollPendingAfterWrite = true, [];
      const r2 = [], n2 = /* @__PURE__ */ new Set();
      if (0 !== t2.length) for (const { fbase_key: e3, value: i2 } of t2) n2.add(e3), JSON.stringify(this.localCache[e3]) !== JSON.stringify(i2) && (this.notifyListeners(e3, i2), r2.push(e3));
      for (const e3 of Object.keys(this.localCache)) this.localCache[e3] && !n2.has(e3) && (this.notifyListeners(e3, null), r2.push(e3));
      return r2;
    } catch (t2) {
      return this.isClosing || e2 !== this.pollGeneration || _logWarn(`Firebase Auth cross-tab polling failed with error: ${t2}`), [];
    }
  }
  notifyListeners(e2, t2) {
    this.localCache[e2] = t2;
    const r2 = this.listeners[e2];
    if (r2) for (const e3 of Array.from(r2)) e3(t2);
  }
  schedulePoll() {
    this.isClosing || 0 === Object.keys(this.listeners).length || (this.activePollPromise ? this.pollQueued = true : this.activePollPromise = this._poll().then(() => {
    }).finally(() => {
      this.activePollPromise = null, this.pollQueued && !this.isClosing && Object.keys(this.listeners).length > 0 && (this.pollQueued = false, this.schedulePoll());
    }));
  }
  startBroadcastChannel() {
    if ("function" != typeof BroadcastChannel) return false;
    try {
      const e2 = new BroadcastChannel(G);
      return e2.onmessage = (e3) => {
        var _a;
        const t2 = (_a = e3.data) == null ? void 0 : _a.key;
        ("string" != typeof t2 || Object.prototype.hasOwnProperty.call(this.listeners, t2)) && this.schedulePoll();
      }, this.broadcastChannel = e2, true;
    } catch {
      return false;
    }
  }
  stopBroadcastChannel() {
    this.broadcastChannel && (this.broadcastChannel.onmessage = null, this.broadcastChannel.close(), this.broadcastChannel = null);
  }
  notifyBroadcastChannel(e2) {
    if ("function" == typeof BroadcastChannel) try {
      if (this.broadcastChannel) this.broadcastChannel.postMessage({ key: e2 });
      else {
        const t2 = new BroadcastChannel(G);
        try {
          t2.postMessage({ key: e2 });
        } finally {
          t2.close();
        }
      }
    } catch {
    }
  }
  startSync() {
    this.stopSync(), this.startBroadcastChannel() || this.startPolling();
  }
  stopSync() {
    this.pollGeneration++, this.stopBroadcastChannel(), this.stopPolling(), this.pollQueued = false, this.pollPendingAfterWrite = false;
  }
  startPolling() {
    this.stopPolling(), this.pollTimer = setInterval(() => {
      this.activePollPromise || this.schedulePoll();
    }, 800);
  }
  stopPolling() {
    this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null);
  }
  _addListener(e2, t2) {
    0 === Object.keys(this.listeners).length && (this.isClosing = false, this.startSync(), this.registerLifecycleListeners()), this.listeners[e2] || (this.listeners[e2] = /* @__PURE__ */ new Set(), e2 in this.localCache || this._get(e2).catch(() => {
    })), this.listeners[e2].add(t2);
  }
  _removeListener(e2, t2) {
    this.listeners[e2] && (this.listeners[e2].delete(t2), 0 === this.listeners[e2].size && delete this.listeners[e2]), 0 === Object.keys(this.listeners).length && (this.stopSync(), this.unregisterLifecycleListeners());
  }
}
IndexedDBLocalPersistence.type = "LOCAL";
const K = IndexedDBLocalPersistence;
function startSignInPhoneMfa(e2, t2) {
  return _performApiRequest(e2, "POST", "/v2/accounts/mfaSignIn:start", _addTidIfNecessary(e2, t2));
}
const J = _generateCallbackName("rcb"), Y = new Delay(3e4, 6e4);
class ReCaptchaLoaderImpl {
  constructor() {
    var _a;
    this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!((_a = _window().grecaptcha) == null ? void 0 : _a.render);
  }
  load(e2, t2 = "") {
    return _assert((function isHostLanguageValid(e3) {
      return e3.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(e3);
    })(t2), e2, "argument-error"), this.shouldResolveImmediately(t2) && isV2(_window().grecaptcha) ? Promise.resolve(_window().grecaptcha) : new Promise((r2, n2) => {
      const i2 = _window().setTimeout(() => {
        n2(_createError(e2, "network-request-failed"));
      }, Y.get());
      _window()[J] = () => {
        _window().clearTimeout(i2), delete _window()[J];
        const s2 = _window().grecaptcha;
        if (!s2 || !isV2(s2)) return void n2(_createError(e2, "internal-error"));
        const o2 = s2.render;
        s2.render = (e3, t3) => {
          const r3 = o2(e3, t3);
          return this.counter++, r3;
        }, this.hostLanguage = t2, r2(s2);
      };
      _loadJS(`${(function _recaptchaV2ScriptUrl() {
        return N.recaptchaV2Script;
      })()}?${querystring({ onload: J, render: "explicit", hl: t2 })}`).catch(() => {
        clearTimeout(i2), n2(_createError(e2, "internal-error"));
      });
    });
  }
  clearedOneInstance() {
    this.counter--;
  }
  shouldResolveImmediately(e2) {
    var _a;
    return !!((_a = _window().grecaptcha) == null ? void 0 : _a.render) && (e2 === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded);
  }
}
class MockReCaptchaLoaderImpl {
  async load(e2) {
    return new MockReCaptcha(e2);
  }
  clearedOneInstance() {
  }
}
const Q = "recaptcha", X = { theme: "light", type: "image" };
class RecaptchaVerifier {
  constructor(e2, t2, r2 = { ...X }) {
    this.parameters = r2, this.type = Q, this.destroyed = false, this.widgetId = null, this.tokenChangeListeners = /* @__PURE__ */ new Set(), this.renderPromise = null, this.recaptcha = null, this.auth = _castAuth(e2), this.isInvisible = "invisible" === this.parameters.size, _assert("undefined" != typeof document, this.auth, "operation-not-supported-in-this-environment");
    const n2 = "string" == typeof t2 ? document.getElementById(t2) : t2;
    _assert(n2, this.auth, "argument-error"), this.container = n2, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new MockReCaptchaLoaderImpl() : new ReCaptchaLoaderImpl(), this.validateStartingState();
  }
  async verify() {
    this.assertNotDestroyed();
    const e2 = await this.render(), t2 = this.getAssertedRecaptcha(), r2 = t2.getResponse(e2);
    return r2 || new Promise((r3) => {
      const tokenChange = (e3) => {
        e3 && (this.tokenChangeListeners.delete(tokenChange), r3(e3));
      };
      this.tokenChangeListeners.add(tokenChange), this.isInvisible && t2.execute(e2);
    });
  }
  render() {
    try {
      this.assertNotDestroyed();
    } catch (e2) {
      return Promise.reject(e2);
    }
    return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((e2) => {
      throw this.renderPromise = null, e2;
    })), this.renderPromise;
  }
  _reset() {
    this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId);
  }
  clear() {
    this.assertNotDestroyed(), this.destroyed = true, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((e2) => {
      this.container.removeChild(e2);
    });
  }
  validateStartingState() {
    _assert(!this.parameters.sitekey, this.auth, "argument-error"), _assert(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), _assert("undefined" != typeof document, this.auth, "operation-not-supported-in-this-environment");
  }
  makeTokenCallback(e2) {
    return (t2) => {
      if (this.tokenChangeListeners.forEach((e3) => e3(t2)), "function" == typeof e2) e2(t2);
      else if ("string" == typeof e2) {
        const r2 = _window()[e2];
        "function" == typeof r2 && r2(t2);
      }
    };
  }
  assertNotDestroyed() {
    _assert(!this.destroyed, this.auth, "internal-error");
  }
  async makeRenderPromise() {
    if (await this.init(), !this.widgetId) {
      let e2 = this.container;
      if (!this.isInvisible) {
        const t2 = document.createElement("div");
        e2.appendChild(t2), e2 = t2;
      }
      this.widgetId = this.getAssertedRecaptcha().render(e2, this.parameters);
    }
    return this.widgetId;
  }
  async init() {
    _assert(_isHttpOrHttps() && !_isWorker(), this.auth, "internal-error"), await (function domReady() {
      let e3 = null;
      return new Promise((t2) => {
        "complete" !== document.readyState ? (e3 = () => t2(), window.addEventListener("load", e3)) : t2();
      }).catch((t2) => {
        throw e3 && window.removeEventListener("load", e3), t2;
      });
    })(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
    const e2 = await (async function getRecaptchaParams(e3) {
      return (await _performApiRequest(e3, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || "";
    })(this.auth);
    _assert(e2, this.auth, "internal-error"), this.parameters.sitekey = e2;
  }
  getAssertedRecaptcha() {
    return _assert(this.recaptcha, this.auth, "internal-error"), this.recaptcha;
  }
}
class ConfirmationResultImpl {
  constructor(e2, t2) {
    this.verificationId = e2, this.onConfirmation = t2;
  }
  confirm(e2) {
    const t2 = PhoneAuthCredential._fromVerification(this.verificationId, e2);
    return this.onConfirmation(t2);
  }
}
async function signInWithPhoneNumber(e2, t2, r2) {
  if (n(e2.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(e2));
  const i2 = _castAuth(e2), s2 = await _verifyPhoneNumber(i2, t2, getModularInstance(r2));
  return new ConfirmationResultImpl(s2, (e3) => signInWithCredential(i2, e3));
}
async function linkWithPhoneNumber(e2, t2, r2) {
  const n2 = getModularInstance(e2);
  await _assertLinkedStatus(false, n2, "phone");
  const i2 = await _verifyPhoneNumber(n2.auth, t2, getModularInstance(r2));
  return new ConfirmationResultImpl(i2, (e3) => linkWithCredential(n2, e3));
}
async function reauthenticateWithPhoneNumber(e2, t2, r2) {
  const i2 = getModularInstance(e2);
  if (n(i2.auth.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(i2.auth));
  const s2 = await _verifyPhoneNumber(i2.auth, t2, getModularInstance(r2));
  return new ConfirmationResultImpl(s2, (e3) => reauthenticateWithCredential(i2, e3));
}
async function _verifyPhoneNumber(e2, t2, r2) {
  var _a;
  if (!e2._getRecaptchaConfig()) try {
    await _initializeRecaptchaConfig(e2);
  } catch (e3) {
    console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.");
  }
  try {
    let n2;
    if (n2 = "string" == typeof t2 ? { phoneNumber: t2 } : t2, "session" in n2) {
      const t3 = n2.session;
      if ("phoneNumber" in n2) {
        _assert("enroll" === t3.type, e2, "internal-error");
        const i2 = { idToken: t3.credential, phoneEnrollmentInfo: { phoneNumber: n2.phoneNumber, clientType: "CLIENT_TYPE_WEB" } }, s2 = handleRecaptchaFlow(e2, i2, "mfaSmsEnrollment", async (e3, t4) => {
          if (t4.phoneEnrollmentInfo.captchaResponse === D) {
            _assert((r2 == null ? void 0 : r2.type) === Q, e3, "argument-error");
            return startEnrollPhoneMfa(e3, await injectRecaptchaV2Token(e3, t4, r2));
          }
          return startEnrollPhoneMfa(e3, t4);
        }, "PHONE_PROVIDER");
        return (await s2.catch((e3) => Promise.reject(e3))).phoneSessionInfo.sessionInfo;
      }
      {
        _assert("signin" === t3.type, e2, "internal-error");
        const i2 = ((_a = n2.multiFactorHint) == null ? void 0 : _a.uid) || n2.multiFactorUid;
        _assert(i2, e2, "missing-multi-factor-info");
        const s2 = { mfaPendingCredential: t3.credential, mfaEnrollmentId: i2, phoneSignInInfo: { clientType: "CLIENT_TYPE_WEB" } }, o2 = handleRecaptchaFlow(e2, s2, "mfaSmsSignIn", async (e3, t4) => {
          if (t4.phoneSignInInfo.captchaResponse === D) {
            _assert((r2 == null ? void 0 : r2.type) === Q, e3, "argument-error");
            return startSignInPhoneMfa(e3, await injectRecaptchaV2Token(e3, t4, r2));
          }
          return startSignInPhoneMfa(e3, t4);
        }, "PHONE_PROVIDER");
        return (await o2.catch((e3) => Promise.reject(e3))).phoneResponseInfo.sessionInfo;
      }
    }
    {
      const t3 = { phoneNumber: n2.phoneNumber, clientType: "CLIENT_TYPE_WEB" }, i2 = handleRecaptchaFlow(e2, t3, "sendVerificationCode", async (e3, t4) => {
        if (t4.captchaResponse === D) {
          _assert((r2 == null ? void 0 : r2.type) === Q, e3, "argument-error");
          return sendPhoneVerificationCode(e3, await injectRecaptchaV2Token(e3, t4, r2));
        }
        return sendPhoneVerificationCode(e3, t4);
      }, "PHONE_PROVIDER");
      return (await i2.catch((e3) => Promise.reject(e3))).sessionInfo;
    }
  } finally {
    r2 == null ? void 0 : r2._reset();
  }
}
async function updatePhoneNumber(e2, t2) {
  const r2 = getModularInstance(e2);
  if (n(r2.auth.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(r2.auth));
  await _link$1(r2, t2);
}
async function injectRecaptchaV2Token(e2, t2, r2) {
  _assert(r2.type === Q, e2, "argument-error");
  const n2 = await r2.verify();
  _assert("string" == typeof n2, e2, "argument-error");
  const i2 = { ...t2 };
  if ("phoneEnrollmentInfo" in i2) {
    const e3 = i2.phoneEnrollmentInfo.phoneNumber, t3 = i2.phoneEnrollmentInfo.captchaResponse, r3 = i2.phoneEnrollmentInfo.clientType, s2 = i2.phoneEnrollmentInfo.recaptchaVersion;
    return Object.assign(i2, { phoneEnrollmentInfo: { phoneNumber: e3, recaptchaToken: n2, captchaResponse: t3, clientType: r3, recaptchaVersion: s2 } }), i2;
  }
  if ("phoneSignInInfo" in i2) {
    const e3 = i2.phoneSignInInfo.captchaResponse, t3 = i2.phoneSignInInfo.clientType, r3 = i2.phoneSignInInfo.recaptchaVersion;
    return Object.assign(i2, { phoneSignInInfo: { recaptchaToken: n2, captchaResponse: e3, clientType: t3, recaptchaVersion: r3 } }), i2;
  }
  return Object.assign(i2, { recaptchaToken: n2 }), i2;
}
class PhoneAuthProvider {
  constructor(e2) {
    this.providerId = PhoneAuthProvider.PROVIDER_ID, this.auth = _castAuth(e2);
  }
  verifyPhoneNumber(e2, t2) {
    return _verifyPhoneNumber(this.auth, e2, getModularInstance(t2));
  }
  static credential(e2, t2) {
    return PhoneAuthCredential._fromVerification(e2, t2);
  }
  static credentialFromResult(e2) {
    const t2 = e2;
    return PhoneAuthProvider.credentialFromTaggedObject(t2);
  }
  static credentialFromError(e2) {
    return PhoneAuthProvider.credentialFromTaggedObject(e2.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: e2 }) {
    if (!e2) return null;
    const { phoneNumber: t2, temporaryProof: r2 } = e2;
    return t2 && r2 ? PhoneAuthCredential._fromTokenResponse(t2, r2) : null;
  }
}
function _withDefaultResolver(e2, t2) {
  return t2 ? _getInstance(t2) : (_assert(e2._popupRedirectResolver, e2, "argument-error"), e2._popupRedirectResolver);
}
PhoneAuthProvider.PROVIDER_ID = "phone", PhoneAuthProvider.PHONE_SIGN_IN_METHOD = "phone";
class IdpCredential extends AuthCredential {
  constructor(e2) {
    super("custom", "custom"), this.params = e2;
  }
  _getIdTokenResponse(e2) {
    return signInWithIdp(e2, this._buildIdpRequest());
  }
  _linkToIdToken(e2, t2) {
    return signInWithIdp(e2, this._buildIdpRequest(t2));
  }
  _getReauthenticationResolver(e2) {
    return signInWithIdp(e2, this._buildIdpRequest());
  }
  _buildIdpRequest(e2) {
    const t2 = { requestUri: this.params.requestUri, sessionId: this.params.sessionId, postBody: this.params.postBody, tenantId: this.params.tenantId, pendingToken: this.params.pendingToken, returnSecureToken: true, returnIdpCredential: true };
    return e2 && (t2.idToken = e2), t2;
  }
}
function _signIn(e2) {
  return _signInWithCredential(e2.auth, new IdpCredential(e2), e2.bypassAuthState);
}
function _reauth(e2) {
  const { auth: t2, user: r2 } = e2;
  return _assert(r2, t2, "internal-error"), _reauthenticate(r2, new IdpCredential(e2), e2.bypassAuthState);
}
async function _link(e2) {
  const { auth: t2, user: r2 } = e2;
  return _assert(r2, t2, "internal-error"), _link$1(r2, new IdpCredential(e2), e2.bypassAuthState);
}
class AbstractPopupRedirectOperation {
  constructor(e2, t2, r2, n2, i2 = false) {
    this.auth = e2, this.resolver = r2, this.user = n2, this.bypassAuthState = i2, this.pendingPromise = null, this.eventManager = null, this.isProcessingEvent = false, this.filter = Array.isArray(t2) ? t2 : [t2];
  }
  execute() {
    return new Promise(async (e2, t2) => {
      this.pendingPromise = { resolve: e2, reject: t2 };
      try {
        if (this.eventManager = await this.resolver._initialize(this.auth), !this.pendingPromise) return;
        if (await this.onExecution(), !this.pendingPromise) return;
        this.eventManager.registerConsumer(this);
      } catch (e3) {
        this.reject(e3);
      }
    });
  }
  async onAuthEvent(e2) {
    if (!this.pendingPromise || this.isProcessingEvent) return;
    this.isProcessingEvent = true, this.unregisterConsumer();
    const { urlResponse: t2, sessionId: r2, postBody: n2, tenantId: i2, error: s2, type: o2 } = e2;
    if (s2) return void this.reject(s2);
    const a2 = { auth: this.auth, requestUri: t2, sessionId: r2, tenantId: i2 || void 0, postBody: n2 || void 0, user: this.user, bypassAuthState: this.bypassAuthState };
    let c2;
    try {
      c2 = await this.getIdpTask(o2)(a2);
    } catch (e3) {
      return void this.reject(e3);
    }
    this.resolve(c2);
  }
  onError(e2) {
    this.isProcessingEvent || this.reject(e2);
  }
  getIdpTask(e2) {
    switch (e2) {
      case "signInViaPopup":
      case "signInViaRedirect":
        return _signIn;
      case "linkViaPopup":
      case "linkViaRedirect":
        return _link;
      case "reauthViaPopup":
      case "reauthViaRedirect":
        return _reauth;
      default:
        _fail(this.auth, "internal-error");
    }
  }
  resolve(e2) {
    if (!this.pendingPromise) return;
    const { resolve: t2 } = this.pendingPromise;
    this.pendingPromise = null, t2(e2), this.unregisterAndCleanUp();
  }
  reject(e2) {
    if (!this.pendingPromise) return;
    const { reject: t2 } = this.pendingPromise;
    this.pendingPromise = null, t2(e2), this.unregisterAndCleanUp();
  }
  unregisterConsumer() {
    this.eventManager && (this.eventManager.unregisterConsumer(this), this.eventManager = null);
  }
  unregisterAndCleanUp() {
    this.unregisterConsumer(), this.pendingPromise = null, this.cleanUp();
  }
}
const Z = new Delay(2e3, 1e4);
async function signInWithPopup(e2, t2, r2) {
  if (n(e2.app)) return Promise.reject(_createError(e2, "operation-not-supported-in-this-environment"));
  const i2 = _castAuth(e2);
  _assertInstanceOf(e2, t2, FederatedAuthProvider);
  const s2 = _withDefaultResolver(i2, r2);
  return new PopupOperation(i2, "signInViaPopup", t2, s2).executeNotNull();
}
async function reauthenticateWithPopup(e2, t2, r2) {
  const i2 = getModularInstance(e2);
  if (n(i2.auth.app)) return Promise.reject(_createError(i2.auth, "operation-not-supported-in-this-environment"));
  _assertInstanceOf(i2.auth, t2, FederatedAuthProvider);
  const s2 = _withDefaultResolver(i2.auth, r2);
  return new PopupOperation(i2.auth, "reauthViaPopup", t2, s2, i2).executeNotNull();
}
async function linkWithPopup(e2, t2, r2) {
  const n2 = getModularInstance(e2);
  _assertInstanceOf(n2.auth, t2, FederatedAuthProvider);
  const i2 = _withDefaultResolver(n2.auth, r2);
  return new PopupOperation(n2.auth, "linkViaPopup", t2, i2, n2).executeNotNull();
}
class PopupOperation extends AbstractPopupRedirectOperation {
  constructor(e2, t2, r2, n2, i2) {
    super(e2, t2, n2, i2), this.provider = r2, this.authWindow = null, this.pollId = null, this.pollStopped = false, PopupOperation.currentPopupAction && PopupOperation.currentPopupAction.cancel(), PopupOperation.currentPopupAction = this;
  }
  async executeNotNull() {
    const e2 = await this.execute();
    return _assert(e2, this.auth, "internal-error"), e2;
  }
  async onExecution() {
    debugAssert(1 === this.filter.length, "Popup operations only handle one event");
    const e2 = _generateEventId();
    if (this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], e2), this.pollStopped) return this.authWindow.close(), void (this.authWindow = null);
    this.authWindow.associatedEvent = e2, this.resolver._originValidation(this.auth).catch((e3) => {
      this.reject(e3);
    }), this.resolver._isIframeWebStorageSupported(this.auth, (e3) => {
      e3 || this.reject(_createError(this.auth, "web-storage-unsupported"));
    }), this.pollUserCancellation();
  }
  onAuthEvent(e2) {
    return this.stopPolling(), super.onAuthEvent(e2);
  }
  get eventId() {
    var _a;
    return ((_a = this.authWindow) == null ? void 0 : _a.associatedEvent) || null;
  }
  cancel() {
    this.reject(_createError(this.auth, "cancelled-popup-request"));
  }
  cleanUp() {
    this.authWindow && this.authWindow.close(), this.stopPolling(), this.authWindow = null, PopupOperation.currentPopupAction === this && (PopupOperation.currentPopupAction = null);
  }
  stopPolling() {
    this.pollStopped = true, null !== this.pollId && (window.clearTimeout(this.pollId), this.pollId = null);
  }
  pollUserCancellation() {
    const poll = () => {
      var _a, _b;
      this.pollStopped || (((_b = (_a = this.authWindow) == null ? void 0 : _a.window) == null ? void 0 : _b.closed) ? this.pollId = window.setTimeout(() => {
        this.pollId = null, this.pollStopped || this.reject(_createError(this.auth, "popup-closed-by-user"));
      }, 2e3) : this.pollId = window.setTimeout(poll, Z.get()));
    };
    poll();
  }
}
PopupOperation.currentPopupAction = null;
const ee = /* @__PURE__ */ new Map();
class RedirectAction extends AbstractPopupRedirectOperation {
  constructor(e2, t2, r2 = false) {
    super(e2, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], t2, void 0, r2), this.eventId = null;
  }
  async execute() {
    let e2 = ee.get(this.auth._key());
    if (!e2) {
      try {
        const t2 = await (async function _getAndClearPendingRedirectStatus(e3, t3) {
          const r2 = pendingRedirectKey(t3), n2 = resolverPersistence(e3);
          if (!await n2._isAvailable()) return false;
          const i2 = "true" === await n2._get(r2);
          return await n2._remove(r2), i2;
        })(this.resolver, this.auth) ? await super.execute() : null;
        e2 = () => Promise.resolve(t2);
      } catch (t2) {
        e2 = () => Promise.reject(t2);
      }
      ee.set(this.auth._key(), e2);
    }
    return this.bypassAuthState || ee.set(this.auth._key(), () => Promise.resolve(null)), e2();
  }
  async onAuthEvent(e2) {
    if ("signInViaRedirect" === e2.type) return super.onAuthEvent(e2);
    if ("unknown" !== e2.type) {
      if (e2.eventId) {
        const t2 = await this.auth._redirectUserForId(e2.eventId);
        if (t2) return this.user = t2, super.onAuthEvent(e2);
        this.resolve(null);
      }
    } else this.resolve(null);
  }
  async onExecution() {
  }
  cleanUp() {
  }
}
async function _setPendingRedirectStatus(e2, t2) {
  return resolverPersistence(e2)._set(pendingRedirectKey(t2), "true");
}
function _overrideRedirectResult(e2, t2) {
  ee.set(e2._key(), t2);
}
function resolverPersistence(e2) {
  return _getInstance(e2._redirectPersistence);
}
function pendingRedirectKey(e2) {
  return _persistenceKeyName("pendingRedirect", e2.config.apiKey, e2.name);
}
function signInWithRedirect(e2, t2, r2) {
  return (async function _signInWithRedirect(e3, t3, r3) {
    if (n(e3.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(e3));
    const i2 = _castAuth(e3);
    _assertInstanceOf(e3, t3, FederatedAuthProvider), await i2._initializationPromise;
    const s2 = _withDefaultResolver(i2, r3);
    return await _setPendingRedirectStatus(s2, i2), s2._openRedirect(i2, t3, "signInViaRedirect");
  })(e2, t2, r2);
}
function reauthenticateWithRedirect(e2, t2, r2) {
  return (async function _reauthenticateWithRedirect(e3, t3, r3) {
    const i2 = getModularInstance(e3);
    if (_assertInstanceOf(i2.auth, t3, FederatedAuthProvider), n(i2.auth.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(i2.auth));
    await i2.auth._initializationPromise;
    const s2 = _withDefaultResolver(i2.auth, r3);
    await _setPendingRedirectStatus(s2, i2.auth);
    const o2 = await prepareUserForRedirect(i2);
    return s2._openRedirect(i2.auth, t3, "reauthViaRedirect", o2);
  })(e2, t2, r2);
}
function linkWithRedirect(e2, t2, r2) {
  return (async function _linkWithRedirect(e3, t3, r3) {
    const n2 = getModularInstance(e3);
    _assertInstanceOf(n2.auth, t3, FederatedAuthProvider), await n2.auth._initializationPromise;
    const i2 = _withDefaultResolver(n2.auth, r3);
    await _assertLinkedStatus(false, n2, t3.providerId), await _setPendingRedirectStatus(i2, n2.auth);
    const s2 = await prepareUserForRedirect(n2);
    return i2._openRedirect(n2.auth, t3, "linkViaRedirect", s2);
  })(e2, t2, r2);
}
async function getRedirectResult(e2, t2) {
  return await _castAuth(e2)._initializationPromise, _getRedirectResult(e2, t2, false);
}
async function _getRedirectResult(e2, t2, r2 = false) {
  if (n(e2.app)) return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(e2));
  const i2 = _castAuth(e2), s2 = _withDefaultResolver(i2, t2), o2 = new RedirectAction(i2, s2, r2), a2 = await o2.execute();
  return a2 && !r2 && (delete a2.user._redirectEventId, await i2._persistUserIfCurrent(a2.user), await i2._setRedirectUser(null, t2)), a2;
}
async function prepareUserForRedirect(e2) {
  const t2 = _generateEventId(`${e2.uid}:::`);
  return e2._redirectEventId = t2, await e2.auth._setRedirectUser(e2), await e2.auth._persistUserIfCurrent(e2), t2;
}
class AuthEventManager {
  constructor(e2) {
    this.auth = e2, this.cachedEventUids = /* @__PURE__ */ new Set(), this.consumers = /* @__PURE__ */ new Set(), this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = false, this.lastProcessedEventTime = Date.now();
  }
  registerConsumer(e2) {
    this.consumers.add(e2), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, e2) && (this.sendToConsumer(this.queuedRedirectEvent, e2), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null);
  }
  unregisterConsumer(e2) {
    this.consumers.delete(e2);
  }
  onEvent(e2) {
    if (this.hasEventBeenHandled(e2)) return false;
    let t2 = false;
    return this.consumers.forEach((r2) => {
      this.isEventForConsumer(e2, r2) && (t2 = true, this.sendToConsumer(e2, r2), this.saveEventToCache(e2));
    }), this.hasHandledPotentialRedirect || !(function isRedirectEvent(e3) {
      switch (e3.type) {
        case "signInViaRedirect":
        case "linkViaRedirect":
        case "reauthViaRedirect":
          return true;
        case "unknown":
          return isNullRedirectEvent(e3);
        default:
          return false;
      }
    })(e2) || (this.hasHandledPotentialRedirect = true, t2 || (this.queuedRedirectEvent = e2, t2 = true)), t2;
  }
  sendToConsumer(e2, t2) {
    var _a;
    if (e2.error && !isNullRedirectEvent(e2)) {
      const r2 = ((_a = e2.error.code) == null ? void 0 : _a.split("auth/")[1]) || "internal-error";
      t2.onError(_createError(this.auth, r2));
    } else t2.onAuthEvent(e2);
  }
  isEventForConsumer(e2, t2) {
    const r2 = null === t2.eventId || !!e2.eventId && e2.eventId === t2.eventId;
    return t2.filter.includes(e2.type) && r2;
  }
  hasEventBeenHandled(e2) {
    return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(eventUid(e2));
  }
  saveEventToCache(e2) {
    this.cachedEventUids.add(eventUid(e2)), this.lastProcessedEventTime = Date.now();
  }
}
function eventUid(e2) {
  return [e2.type, e2.eventId, e2.sessionId, e2.tenantId].filter((e3) => e3).join("-");
}
function isNullRedirectEvent({ type: e2, error: t2 }) {
  return "unknown" === e2 && "auth/no-auth-event" === (t2 == null ? void 0 : t2.code);
}
const te = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/, re = /^https?/;
async function _validateOrigin(e2) {
  if (e2.config.emulator) return;
  const { authorizedDomains: t2 } = await (async function _getProjectConfig(e3, t3 = {}) {
    return _performApiRequest(e3, "GET", "/v1/projects", t3);
  })(e2);
  for (const e3 of t2) try {
    if (matchDomain(e3)) return;
  } catch {
  }
  _fail(e2, "unauthorized-domain");
}
function matchDomain(e2) {
  const t2 = _getCurrentUrl(), { protocol: r2, hostname: n2 } = new URL(t2);
  if (e2.startsWith("chrome-extension://")) {
    const i3 = new URL(e2);
    return "" === i3.hostname && "" === n2 ? "chrome-extension:" === r2 && e2.replace("chrome-extension://", "") === t2.replace("chrome-extension://", "") : "chrome-extension:" === r2 && i3.hostname === n2;
  }
  if (!re.test(r2)) return false;
  if (te.test(e2)) return n2 === e2;
  const i2 = e2.replace(/\./g, "\\.");
  return new RegExp("^(.+\\." + i2 + "|" + i2 + ")$", "i").test(n2);
}
const ne = new Delay(3e4, 6e4);
function resetUnloadedGapiModules() {
  const e2 = _window().___jsl;
  if (e2 == null ? void 0 : e2.H) {
    for (const t2 of Object.keys(e2.H)) if (e2.H[t2].r = e2.H[t2].r || [], e2.H[t2].L = e2.H[t2].L || [], e2.H[t2].r = [...e2.H[t2].L], e2.CP) for (let t3 = 0; t3 < e2.CP.length; t3++) e2.CP[t3] = null;
  }
}
function loadGapi(e2) {
  return new Promise((t2, r2) => {
    var _a, _b, _c;
    function loadGapiIframe() {
      resetUnloadedGapiModules(), gapi.load("gapi.iframes", { callback: () => {
        t2(gapi.iframes.getContext());
      }, ontimeout: () => {
        resetUnloadedGapiModules(), r2(_createError(e2, "network-request-failed"));
      }, timeout: ne.get() });
    }
    if ((_b = (_a = _window().gapi) == null ? void 0 : _a.iframes) == null ? void 0 : _b.Iframe) t2(gapi.iframes.getContext());
    else {
      if (!((_c = _window().gapi) == null ? void 0 : _c.load)) {
        const t3 = _generateCallbackName("iframefcb");
        return _window()[t3] = () => {
          gapi.load ? loadGapiIframe() : r2(_createError(e2, "network-request-failed"));
        }, _loadJS(`${(function _gapiScriptUrl() {
          return N.gapiScript;
        })()}?onload=${t3}`).catch((e3) => r2(e3));
      }
      loadGapiIframe();
    }
  }).catch((e3) => {
    throw ie = null, e3;
  });
}
let ie = null;
const se = new Delay(5e3, 15e3), oe = { style: { position: "absolute", top: "-100px", width: "1px", height: "1px" }, "aria-hidden": "true", tabindex: "-1" }, ae = /* @__PURE__ */ new Map([["identitytoolkit.googleapis.com", "p"], ["staging-identitytoolkit.sandbox.googleapis.com", "s"], ["test-identitytoolkit.sandbox.googleapis.com", "t"]]);
function getIframeUrl(e2) {
  const t2 = e2.config;
  _assert(t2.authDomain, e2, "auth-domain-config-required");
  const n2 = t2.emulator ? _emulatorUrl(t2, "emulator/auth/iframe") : `https://${e2.config.authDomain}/__/auth/iframe`, i2 = { apiKey: t2.apiKey, appName: e2.name, v: r }, s2 = ae.get(e2.config.apiHost);
  s2 && (i2.eid = s2);
  const o2 = e2._getFrameworks();
  return o2.length && (i2.fw = o2.join(",")), `${n2}?${querystring(i2).slice(1)}`;
}
async function _openIframe(e2) {
  const t2 = await (function _loadGapi(e3) {
    return ie = ie || loadGapi(e3), ie;
  })(e2), r2 = _window().gapi;
  return _assert(r2, e2, "internal-error"), t2.open({ where: document.body, url: getIframeUrl(e2), messageHandlersFilter: r2.iframes.CROSS_ORIGIN_IFRAMES_FILTER, attributes: oe, dontclear: true }, (t3) => new Promise(async (r3, n2) => {
    await t3.restyle({ setHideOnLeave: false });
    const i2 = _createError(e2, "network-request-failed"), s2 = _window().setTimeout(() => {
      n2(i2);
    }, se.get());
    function clearTimerAndResolve() {
      _window().clearTimeout(s2), r3(t3);
    }
    t3.ping(clearTimerAndResolve).then(clearTimerAndResolve, () => {
      n2(i2);
    });
  }));
}
const ce = { location: "yes", resizable: "yes", statusbar: "yes", toolbar: "no" };
class AuthPopup {
  constructor(e2) {
    this.window = e2, this.associatedEvent = null;
  }
  close() {
    if (this.window) try {
      this.window.close();
    } catch (e2) {
    }
  }
}
function _open(e2, t2, r2, n2 = 500, i2 = 600) {
  const s2 = Math.max((window.screen.availHeight - i2) / 2, 0).toString(), o2 = Math.max((window.screen.availWidth - n2) / 2, 0).toString();
  let a2 = "";
  const c2 = { ...ce, width: n2.toString(), height: i2.toString(), top: s2, left: o2 }, u2 = getUA().toLowerCase();
  r2 && (a2 = _isChromeIOS(u2) ? "_blank" : r2), _isFirefox(u2) && (t2 = t2 || "http://localhost", c2.scrollbars = "yes");
  const d2 = Object.entries(c2).reduce((e3, [t3, r3]) => `${e3}${t3}=${r3},`, "");
  if ((function _isIOSStandalone(e3 = getUA()) {
    var _a;
    return _isIOS(e3) && !!((_a = window.navigator) == null ? void 0 : _a.standalone);
  })(u2) && "_self" !== a2) return (function openAsNewWindowIOS(e3, t3) {
    const r3 = document.createElement("a");
    r3.href = e3, r3.target = t3;
    const n3 = document.createEvent("MouseEvent");
    n3.initMouseEvent("click", true, true, window, 1, 0, 0, 0, 0, false, false, false, false, 1, null), r3.dispatchEvent(n3);
  })(t2 || "", a2), new AuthPopup(null);
  const l2 = window.open(t2 || "", a2, d2);
  _assert(l2, e2, "popup-blocked");
  try {
    l2.focus();
  } catch (e3) {
  }
  return new AuthPopup(l2);
}
const ue = "__/auth/handler", de = "emulator/auth/handler", le = encodeURIComponent("fac");
async function _getRedirectUrl(e2, t2, n2, i2, s2, o2) {
  _assert(e2.config.authDomain, e2, "auth-domain-config-required"), _assert(e2.config.apiKey, e2, "invalid-api-key");
  const a2 = { apiKey: e2.config.apiKey, appName: e2.name, authType: n2, redirectUrl: i2, v: r, eventId: s2 };
  if (t2 instanceof FederatedAuthProvider) {
    t2.setDefaultLanguage(e2.languageCode), a2.providerId = t2.providerId || "", (function isEmpty(e3) {
      for (const t3 in e3) if (Object.prototype.hasOwnProperty.call(e3, t3)) return false;
      return true;
    })(t2.getCustomParameters()) || (a2.customParameters = JSON.stringify(t2.getCustomParameters()));
    for (const [e3, t3] of Object.entries({})) a2[e3] = t3;
  }
  if (t2 instanceof BaseOAuthProvider) {
    const e3 = t2.getScopes().filter((e4) => "" !== e4);
    e3.length > 0 && (a2.scopes = e3.join(","));
  }
  e2.tenantId && (a2.tid = e2.tenantId);
  const c2 = a2;
  for (const e3 of Object.keys(c2)) void 0 === c2[e3] && delete c2[e3];
  const u2 = await e2._getAppCheckToken(), d2 = u2 ? `#${le}=${encodeURIComponent(u2)}` : "";
  return `${(function getHandlerBase({ config: e3 }) {
    if (!e3.emulator) return `https://${e3.authDomain}/${ue}`;
    return _emulatorUrl(e3, de);
  })(e2)}?${querystring(c2).slice(1)}${d2}`;
}
const he = "webStorageSupport";
const pe = class BrowserPopupRedirectResolver {
  constructor() {
    this.eventManagers = {}, this.iframes = {}, this.originValidationPromises = {}, this._redirectPersistence = H, this._completeRedirectFn = _getRedirectResult, this._overrideRedirectResult = _overrideRedirectResult;
  }
  async _openPopup(e2, t2, r2, n2) {
    var _a;
    debugAssert((_a = this.eventManagers[e2._key()]) == null ? void 0 : _a.manager, "_initialize() not called before _openPopup()");
    return _open(e2, await _getRedirectUrl(e2, t2, r2, _getCurrentUrl(), n2), _generateEventId());
  }
  async _openRedirect(e2, t2, r2, n2) {
    await this._originValidation(e2);
    return (function _setWindowLocation(e3) {
      _window().location.href = e3;
    })(await _getRedirectUrl(e2, t2, r2, _getCurrentUrl(), n2)), new Promise(() => {
    });
  }
  _initialize(e2) {
    const t2 = e2._key();
    if (this.eventManagers[t2]) {
      const { manager: e3, promise: r3 } = this.eventManagers[t2];
      return e3 ? Promise.resolve(e3) : (debugAssert(r3, "If manager is not set, promise should be"), r3);
    }
    const r2 = this.initAndGetManager(e2);
    return this.eventManagers[t2] = { promise: r2 }, r2.catch(() => {
      delete this.eventManagers[t2];
    }), r2;
  }
  async initAndGetManager(e2) {
    const t2 = await _openIframe(e2), r2 = new AuthEventManager(e2);
    return t2.register("authEvent", (t3) => {
      _assert(t3 == null ? void 0 : t3.authEvent, e2, "invalid-auth-event");
      return { status: r2.onEvent(t3.authEvent) ? "ACK" : "ERROR" };
    }, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER), this.eventManagers[e2._key()] = { manager: r2 }, this.iframes[e2._key()] = t2, r2;
  }
  _isIframeWebStorageSupported(e2, t2) {
    this.iframes[e2._key()].send(he, { type: he }, (r2) => {
      var _a;
      const n2 = (_a = r2 == null ? void 0 : r2[0]) == null ? void 0 : _a[he];
      void 0 !== n2 && t2(!!n2), _fail(e2, "internal-error");
    }, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER);
  }
  _originValidation(e2) {
    const t2 = e2._key();
    return this.originValidationPromises[t2] || (this.originValidationPromises[t2] = _validateOrigin(e2)), this.originValidationPromises[t2];
  }
  get _shouldInitProactively() {
    return _isMobileBrowser() || _isSafari() || _isIOS();
  }
};
class MultiFactorAssertionImpl {
  constructor(e2) {
    this.factorId = e2;
  }
  _process(e2, t2, r2) {
    switch (t2.type) {
      case "enroll":
        return this._finalizeEnroll(e2, t2.credential, r2);
      case "signin":
        return this._finalizeSignIn(e2, t2.credential);
      default:
        return debugFail("unexpected MultiFactorSessionType");
    }
  }
}
class PhoneMultiFactorAssertionImpl extends MultiFactorAssertionImpl {
  constructor(e2) {
    super("phone"), this.credential = e2;
  }
  static _fromCredential(e2) {
    return new PhoneMultiFactorAssertionImpl(e2);
  }
  _finalizeEnroll(e2, t2, r2) {
    return (function finalizeEnrollPhoneMfa(e3, t3) {
      return _performApiRequest(e3, "POST", "/v2/accounts/mfaEnrollment:finalize", _addTidIfNecessary(e3, t3));
    })(e2, { idToken: t2, displayName: r2, phoneVerificationInfo: this.credential._makeVerificationRequest() });
  }
  _finalizeSignIn(e2, t2) {
    return (function finalizeSignInPhoneMfa(e3, t3) {
      return _performApiRequest(e3, "POST", "/v2/accounts/mfaSignIn:finalize", _addTidIfNecessary(e3, t3));
    })(e2, { mfaPendingCredential: t2, phoneVerificationInfo: this.credential._makeVerificationRequest() });
  }
}
class PhoneMultiFactorGenerator {
  constructor() {
  }
  static assertion(e2) {
    return PhoneMultiFactorAssertionImpl._fromCredential(e2);
  }
}
PhoneMultiFactorGenerator.FACTOR_ID = "phone";
class TotpMultiFactorGenerator {
  static assertionForEnrollment(e2, t2) {
    return TotpMultiFactorAssertionImpl._fromSecret(e2, t2);
  }
  static assertionForSignIn(e2, t2) {
    return TotpMultiFactorAssertionImpl._fromEnrollmentId(e2, t2);
  }
  static async generateSecret(e2) {
    var _a;
    const t2 = e2;
    _assert(void 0 !== ((_a = t2.user) == null ? void 0 : _a.auth), "internal-error");
    const r2 = await (function startEnrollTotpMfa(e3, t3) {
      return _performApiRequest(e3, "POST", "/v2/accounts/mfaEnrollment:start", _addTidIfNecessary(e3, t3));
    })(t2.user.auth, { idToken: t2.credential, totpEnrollmentInfo: {} });
    return TotpSecret._fromStartTotpMfaEnrollmentResponse(r2, t2.user.auth);
  }
}
TotpMultiFactorGenerator.FACTOR_ID = "totp";
class TotpMultiFactorAssertionImpl extends MultiFactorAssertionImpl {
  constructor(e2, t2, r2) {
    super("totp"), this.otp = e2, this.enrollmentId = t2, this.secret = r2;
  }
  static _fromSecret(e2, t2) {
    return new TotpMultiFactorAssertionImpl(t2, void 0, e2);
  }
  static _fromEnrollmentId(e2, t2) {
    return new TotpMultiFactorAssertionImpl(t2, e2);
  }
  async _finalizeEnroll(e2, t2, r2) {
    return _assert(void 0 !== this.secret, e2, "argument-error"), (function finalizeEnrollTotpMfa(e3, t3) {
      return _performApiRequest(e3, "POST", "/v2/accounts/mfaEnrollment:finalize", _addTidIfNecessary(e3, t3));
    })(e2, { idToken: t2, displayName: r2, totpVerificationInfo: this.secret._makeTotpVerificationInfo(this.otp) });
  }
  async _finalizeSignIn(e2, t2) {
    _assert(void 0 !== this.enrollmentId && void 0 !== this.otp, e2, "argument-error");
    const r2 = { verificationCode: this.otp };
    return (function finalizeSignInTotpMfa(e3, t3) {
      return _performApiRequest(e3, "POST", "/v2/accounts/mfaSignIn:finalize", _addTidIfNecessary(e3, t3));
    })(e2, { mfaPendingCredential: t2, mfaEnrollmentId: this.enrollmentId, totpVerificationInfo: r2 });
  }
}
class TotpSecret {
  constructor(e2, t2, r2, n2, i2, s2, o2) {
    this.sessionInfo = s2, this.auth = o2, this.secretKey = e2, this.hashingAlgorithm = t2, this.codeLength = r2, this.codeIntervalSeconds = n2, this.enrollmentCompletionDeadline = i2;
  }
  static _fromStartTotpMfaEnrollmentResponse(e2, t2) {
    return new TotpSecret(e2.totpSessionInfo.sharedSecretKey, e2.totpSessionInfo.hashingAlgorithm, e2.totpSessionInfo.verificationCodeLength, e2.totpSessionInfo.periodSec, new Date(e2.totpSessionInfo.finalizeEnrollmentTime).toUTCString(), e2.totpSessionInfo.sessionInfo, t2);
  }
  _makeTotpVerificationInfo(e2) {
    return { sessionInfo: this.sessionInfo, verificationCode: e2 };
  }
  generateQrCodeUrl(e2, t2) {
    var _a;
    let r2 = false;
    return (_isEmptyString(e2) || _isEmptyString(t2)) && (r2 = true), r2 && (_isEmptyString(e2) && (e2 = ((_a = this.auth.currentUser) == null ? void 0 : _a.email) || "unknownuser"), _isEmptyString(t2) && (t2 = this.auth.name)), `otpauth://totp/${t2}:${e2}?secret=${this.secretKey}&issuer=${t2}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`;
  }
}
function _isEmptyString(e2) {
  return void 0 === e2 || 0 === (e2 == null ? void 0 : e2.length);
}
var fe = "@firebase/auth", me = "1.13.13";
class AuthInterop {
  constructor(e2) {
    this.auth = e2, this.internalListeners = /* @__PURE__ */ new Map();
  }
  getUid() {
    var _a;
    return this.assertAuthConfigured(), ((_a = this.auth.currentUser) == null ? void 0 : _a.uid) || null;
  }
  async getToken(e2) {
    if (this.assertAuthConfigured(), await this.auth._initializationPromise, !this.auth.currentUser) return null;
    return { accessToken: await this.auth.currentUser.getIdToken(e2) };
  }
  addAuthTokenListener(e2) {
    if (this.assertAuthConfigured(), this.internalListeners.has(e2)) return;
    const t2 = this.auth.onIdTokenChanged((t3) => {
      e2((t3 == null ? void 0 : t3.stsTokenManager.accessToken) || null);
    });
    this.internalListeners.set(e2, t2), this.updateProactiveRefresh();
  }
  removeAuthTokenListener(e2) {
    this.assertAuthConfigured();
    const t2 = this.internalListeners.get(e2);
    t2 && (this.internalListeners.delete(e2), t2(), this.updateProactiveRefresh());
  }
  assertAuthConfigured() {
    _assert(this.auth._initializationPromise, "dependent-sdk-initialized-before-auth");
  }
  updateProactiveRefresh() {
    this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh();
  }
}
const ge = getExperimentalSetting("authIdTokenMaxAge") || 300;
let _e = null;
function getAuth(e2 = i()) {
  var _a, _b;
  const t2 = _getProvider(e2, "auth");
  if (t2.isInitialized()) return t2.getImmediate();
  const r2 = initializeAuth(e2, { popupRedirectResolver: pe, persistence: [K, W, H] }), n2 = getExperimentalSetting("authTokenSyncURL");
  if (n2 && "boolean" == typeof isSecureContext && isSecureContext) {
    const e3 = new URL(n2, location.origin);
    if (location.origin === e3.origin) {
      const t3 = (s2 = e3.toString(), async (e4) => {
        const t4 = e4 && await e4.getIdTokenResult(), r3 = t4 && ((/* @__PURE__ */ new Date()).getTime() - Date.parse(t4.issuedAtTime)) / 1e3;
        if (r3 && r3 > ge) return;
        const n3 = t4 == null ? void 0 : t4.token;
        _e !== n3 && (_e = n3, await fetch(s2, { method: n3 ? "POST" : "DELETE", headers: n3 ? { Authorization: `Bearer ${n3}` } : {} }));
      });
      beforeAuthStateChanged(r2, t3, () => t3(r2.currentUser)), onIdTokenChanged(r2, (e4) => t3(e4));
    }
  }
  var s2;
  const o2 = (a2 = "auth", (_b = (_a = getDefaults()) == null ? void 0 : _a.emulatorHosts) == null ? void 0 : _b[a2]);
  var a2;
  return o2 && connectAuthEmulator(r2, `http://${o2}`), r2;
}
!(function _setExternalJSProvider(e2) {
  N = e2;
})({ loadJS: function _loadJSInBrowser(e2) {
  return new Promise((t2, r2) => {
    const n2 = document.createElement("script");
    try {
      s(n2, e2);
    } catch (e3) {
      return void r2(e3);
    }
    n2.onload = t2, n2.onerror = (e3) => {
      const t3 = _createError("internal-error");
      t3.customData = e3, r2(t3);
    }, n2.type = "text/javascript", n2.charset = "UTF-8", (function getScriptParentElement() {
      var _a, _b;
      return (_b = (_a = document.getElementsByTagName("head")) == null ? void 0 : _a[0]) != null ? _b : document;
    })().appendChild(n2);
  });
}, gapiScript: "https://apis.google.com/js/api.js", recaptchaV2Script: "https://www.google.com/recaptcha/api.js", recaptchaEnterpriseScript: "https://www.google.com/recaptcha/enterprise.js?render=" }), (function registerAuth(r2) {
  e(new Component("auth", (e2, { options: t2 }) => {
    const n2 = e2.getProvider("app").getImmediate(), i2 = e2.getProvider("heartbeat"), s2 = e2.getProvider("app-check-internal"), { apiKey: o2, authDomain: a2 } = n2.options;
    _assert(o2 && !o2.includes(":"), "invalid-api-key", { appName: n2.name });
    const c2 = { apiKey: o2, authDomain: a2, clientPlatform: r2, apiHost: "identitytoolkit.googleapis.com", tokenApiHost: "securetoken.googleapis.com", apiScheme: "https", sdkClientVersion: _getClientVersion(r2) }, u2 = new AuthImpl(n2, i2, s2, c2);
    return (function _initializeAuthInstance(e3, t3) {
      const r3 = (t3 == null ? void 0 : t3.persistence) || [], n3 = (Array.isArray(r3) ? r3 : [r3]).map(_getInstance);
      (t3 == null ? void 0 : t3.errorMap) && e3._updateErrorMap(t3.errorMap), e3._initializeWithPersistence(n3, t3 == null ? void 0 : t3.popupRedirectResolver);
    })(u2, t2), u2;
  }, "PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e2, t2, r3) => {
    e2.getProvider("auth-internal").initialize();
  })), e(new Component("auth-internal", (e2) => ((e3) => new AuthInterop(e3))(_castAuth(e2.getProvider("auth").getImmediate())), "PRIVATE").setInstantiationMode("EXPLICIT")), t(fe, me, (function getVersionForPlatform(e2) {
    switch (e2) {
      case "Node":
        return "node";
      case "ReactNative":
        return "rn";
      case "Worker":
        return "webworker";
      case "Cordova":
        return "cordova";
      case "WebExtension":
        return "web-extension";
      default:
        return;
    }
  })(r2)), t(fe, me, "esm2020");
})("Browser");
export { E as ActionCodeOperation, ActionCodeURL, AuthCredential, w as AuthErrorCodes, EmailAuthCredential, EmailAuthProvider, FacebookAuthProvider, g as FactorId, GithubAuthProvider, GoogleAuthProvider, OAuthCredential, OAuthProvider, v as OperationType, PhoneAuthCredential, PhoneAuthProvider, PhoneMultiFactorGenerator, _ as ProviderId, RecaptchaVerifier, SAMLAuthProvider, I as SignInMethod, TotpMultiFactorGenerator, TotpSecret, TwitterAuthProvider, applyActionCode, beforeAuthStateChanged, x as browserCookiePersistence, W as browserLocalPersistence, pe as browserPopupRedirectResolver, H as browserSessionPersistence, checkActionCode, confirmPasswordReset, connectAuthEmulator, createUserWithEmailAndPassword, y as debugErrorMap, deleteUser, fetchSignInMethodsForEmail, getAdditionalUserInfo, getAuth, getIdToken, getIdTokenResult, getMultiFactorResolver, getRedirectResult, O as inMemoryPersistence, K as indexedDBLocalPersistence, initializeAuth, initializeRecaptchaConfig, isSignInWithEmailLink, linkWithCredential, linkWithPhoneNumber, linkWithPopup, linkWithRedirect, multiFactor, onAuthStateChanged, onIdTokenChanged, parseActionCodeURL, A as prodErrorMap, reauthenticateWithCredential, reauthenticateWithPhoneNumber, reauthenticateWithPopup, reauthenticateWithRedirect, reload, revokeAccessToken, sendEmailVerification, sendPasswordResetEmail, sendSignInLinkToEmail, setPersistence, signInAnonymously, signInWithCredential, signInWithCustomToken, signInWithEmailAndPassword, signInWithEmailLink, signInWithPhoneNumber, signInWithPopup, signInWithRedirect, signOut, unlink, updateCurrentUser, updateEmail, updatePassword, updatePhoneNumber, updateProfile, useDeviceLanguage, validatePassword, verifyBeforeUpdateEmail, verifyPasswordResetCode };
