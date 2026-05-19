function Tx(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const s in r)
                if (s !== "default" && !(s in e)) {
                    const i = Object.getOwnPropertyDescriptor(r, s);
                    i && Object.defineProperty(e, s, i.get ? i : {
                        enumerable: !0,
                        get: () => r[s]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const s of document.querySelectorAll('link[rel="modulepreload"]'))
        r(s);
    new MutationObserver(s => {
        for (const i of s)
            if (i.type === "childList")
                for (const o of i.addedNodes)
                    o.tagName === "LINK" && o.rel === "modulepreload" && r(o)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(s) {
        const i = {};
        return s.integrity && (i.integrity = s.integrity),
        s.referrerPolicy && (i.referrerPolicy = s.referrerPolicy),
        s.crossOrigin === "use-credentials" ? i.credentials = "include" : s.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin",
        i
    }
    function r(s) {
        if (s.ep)
            return;
        s.ep = !0;
        const i = n(s);
        fetch(s.href, i)
    }
}
)();
function Lp(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var Op = {
    exports: {}
}
  , zo = {}
  , Vp = {
    exports: {}
}
  , q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ni = Symbol.for("react.element")
  , Px = Symbol.for("react.portal")
  , _x = Symbol.for("react.fragment")
  , Rx = Symbol.for("react.strict_mode")
  , Ax = Symbol.for("react.profiler")
  , Dx = Symbol.for("react.provider")
  , Mx = Symbol.for("react.context")
  , Lx = Symbol.for("react.forward_ref")
  , Ox = Symbol.for("react.suspense")
  , Vx = Symbol.for("react.memo")
  , Ix = Symbol.for("react.lazy")
  , Md = Symbol.iterator;
function Fx(e) {
    return e === null || typeof e != "object" ? null : (e = Md && e[Md] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var Ip = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , Fp = Object.assign
  , Bp = {};
function Wr(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Bp,
    this.updater = n || Ip
}
Wr.prototype.isReactComponent = {};
Wr.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
Wr.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function zp() {}
zp.prototype = Wr.prototype;
function Mu(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Bp,
    this.updater = n || Ip
}
var Lu = Mu.prototype = new zp;
Lu.constructor = Mu;
Fp(Lu, Wr.prototype);
Lu.isPureReactComponent = !0;
var Ld = Array.isArray
  , Up = Object.prototype.hasOwnProperty
  , Ou = {
    current: null
}
  , $p = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Hp(e, t, n) {
    var r, s = {}, i = null, o = null;
    if (t != null)
        for (r in t.ref !== void 0 && (o = t.ref),
        t.key !== void 0 && (i = "" + t.key),
        t)
            Up.call(t, r) && !$p.hasOwnProperty(r) && (s[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1)
        s.children = n;
    else if (1 < a) {
        for (var l = Array(a), u = 0; u < a; u++)
            l[u] = arguments[u + 2];
        s.children = l
    }
    if (e && e.defaultProps)
        for (r in a = e.defaultProps,
        a)
            s[r] === void 0 && (s[r] = a[r]);
    return {
        $$typeof: ni,
        type: e,
        key: i,
        ref: o,
        props: s,
        _owner: Ou.current
    }
}
function Bx(e, t) {
    return {
        $$typeof: ni,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function Vu(e) {
    return typeof e == "object" && e !== null && e.$$typeof === ni
}
function zx(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var Od = /\/+/g;
function Ca(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? zx("" + e.key) : t.toString(36)
}
function $i(e, t, n, r, s) {
    var i = typeof e;
    (i === "undefined" || i === "boolean") && (e = null);
    var o = !1;
    if (e === null)
        o = !0;
    else
        switch (i) {
        case "string":
        case "number":
            o = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case ni:
            case Px:
                o = !0
            }
        }
    if (o)
        return o = e,
        s = s(o),
        e = r === "" ? "." + Ca(o, 0) : r,
        Ld(s) ? (n = "",
        e != null && (n = e.replace(Od, "$&/") + "/"),
        $i(s, t, n, "", function(u) {
            return u
        })) : s != null && (Vu(s) && (s = Bx(s, n + (!s.key || o && o.key === s.key ? "" : ("" + s.key).replace(Od, "$&/") + "/") + e)),
        t.push(s)),
        1;
    if (o = 0,
    r = r === "" ? "." : r + ":",
    Ld(e))
        for (var a = 0; a < e.length; a++) {
            i = e[a];
            var l = r + Ca(i, a);
            o += $i(i, t, n, l, s)
        }
    else if (l = Fx(e),
    typeof l == "function")
        for (e = l.call(e),
        a = 0; !(i = e.next()).done; )
            i = i.value,
            l = r + Ca(i, a++),
            o += $i(i, t, n, l, s);
    else if (i === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return o
}
function wi(e, t, n) {
    if (e == null)
        return e;
    var r = []
      , s = 0;
    return $i(e, r, "", "", function(i) {
        return t.call(n, i, s++)
    }),
    r
}
function Ux(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = n)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var He = {
    current: null
}
  , Hi = {
    transition: null
}
  , $x = {
    ReactCurrentDispatcher: He,
    ReactCurrentBatchConfig: Hi,
    ReactCurrentOwner: Ou
};
function Wp() {
    throw Error("act(...) is not supported in production builds of React.")
}
q.Children = {
    map: wi,
    forEach: function(e, t, n) {
        wi(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return wi(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return wi(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!Vu(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
q.Component = Wr;
q.Fragment = _x;
q.Profiler = Ax;
q.PureComponent = Mu;
q.StrictMode = Rx;
q.Suspense = Ox;
q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $x;
q.act = Wp;
q.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = Fp({}, e.props)
      , s = e.key
      , i = e.ref
      , o = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (i = t.ref,
        o = Ou.current),
        t.key !== void 0 && (s = "" + t.key),
        e.type && e.type.defaultProps)
            var a = e.type.defaultProps;
        for (l in t)
            Up.call(t, l) && !$p.hasOwnProperty(l) && (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l])
    }
    var l = arguments.length - 2;
    if (l === 1)
        r.children = n;
    else if (1 < l) {
        a = Array(l);
        for (var u = 0; u < l; u++)
            a[u] = arguments[u + 2];
        r.children = a
    }
    return {
        $$typeof: ni,
        type: e.type,
        key: s,
        ref: i,
        props: r,
        _owner: o
    }
}
;
q.createContext = function(e) {
    return e = {
        $$typeof: Mx,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: Dx,
        _context: e
    },
    e.Consumer = e
}
;
q.createElement = Hp;
q.createFactory = function(e) {
    var t = Hp.bind(null, e);
    return t.type = e,
    t
}
;
q.createRef = function() {
    return {
        current: null
    }
}
;
q.forwardRef = function(e) {
    return {
        $$typeof: Lx,
        render: e
    }
}
;
q.isValidElement = Vu;
q.lazy = function(e) {
    return {
        $$typeof: Ix,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: Ux
    }
}
;
q.memo = function(e, t) {
    return {
        $$typeof: Vx,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
q.startTransition = function(e) {
    var t = Hi.transition;
    Hi.transition = {};
    try {
        e()
    } finally {
        Hi.transition = t
    }
}
;
q.unstable_act = Wp;
q.useCallback = function(e, t) {
    return He.current.useCallback(e, t)
}
;
q.useContext = function(e) {
    return He.current.useContext(e)
}
;
q.useDebugValue = function() {}
;
q.useDeferredValue = function(e) {
    return He.current.useDeferredValue(e)
}
;
q.useEffect = function(e, t) {
    return He.current.useEffect(e, t)
}
;
q.useId = function() {
    return He.current.useId()
}
;
q.useImperativeHandle = function(e, t, n) {
    return He.current.useImperativeHandle(e, t, n)
}
;
q.useInsertionEffect = function(e, t) {
    return He.current.useInsertionEffect(e, t)
}
;
q.useLayoutEffect = function(e, t) {
    return He.current.useLayoutEffect(e, t)
}
;
q.useMemo = function(e, t) {
    return He.current.useMemo(e, t)
}
;
q.useReducer = function(e, t, n) {
    return He.current.useReducer(e, t, n)
}
;
q.useRef = function(e) {
    return He.current.useRef(e)
}
;
q.useState = function(e) {
    return He.current.useState(e)
}
;
q.useSyncExternalStore = function(e, t, n) {
    return He.current.useSyncExternalStore(e, t, n)
}
;
q.useTransition = function() {
    return He.current.useTransition()
}
;
q.version = "18.3.1";
Vp.exports = q;
var b = Vp.exports;
const _ = Lp(b)
  , Hx = Tx({
    __proto__: null,
    default: _
}, [b]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wx = b
  , Kx = Symbol.for("react.element")
  , qx = Symbol.for("react.fragment")
  , Yx = Object.prototype.hasOwnProperty
  , Gx = Wx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , Xx = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Kp(e, t, n) {
    var r, s = {}, i = null, o = null;
    n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (o = t.ref);
    for (r in t)
        Yx.call(t, r) && !Xx.hasOwnProperty(r) && (s[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            s[r] === void 0 && (s[r] = t[r]);
    return {
        $$typeof: Kx,
        type: e,
        key: i,
        ref: o,
        props: s,
        _owner: Gx.current
    }
}
zo.Fragment = qx;
zo.jsx = Kp;
zo.jsxs = Kp;
Op.exports = zo;
var c = Op.exports
  , qp = {
    exports: {}
}
  , ut = {}
  , Yp = {
    exports: {}
}
  , Gp = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(P, L) {
        var R = P.length;
        P.push(L);
        e: for (; 0 < R; ) {
            var W = R - 1 >>> 1
              , J = P[W];
            if (0 < s(J, L))
                P[W] = L,
                P[R] = J,
                R = W;
            else
                break e
        }
    }
    function n(P) {
        return P.length === 0 ? null : P[0]
    }
    function r(P) {
        if (P.length === 0)
            return null;
        var L = P[0]
          , R = P.pop();
        if (R !== L) {
            P[0] = R;
            e: for (var W = 0, J = P.length, O = J >>> 1; W < O; ) {
                var $ = 2 * (W + 1) - 1
                  , K = P[$]
                  , re = $ + 1
                  , pe = P[re];
                if (0 > s(K, R))
                    re < J && 0 > s(pe, K) ? (P[W] = pe,
                    P[re] = R,
                    W = re) : (P[W] = K,
                    P[$] = R,
                    W = $);
                else if (re < J && 0 > s(pe, R))
                    P[W] = pe,
                    P[re] = R,
                    W = re;
                else
                    break e
            }
        }
        return L
    }
    function s(P, L) {
        var R = P.sortIndex - L.sortIndex;
        return R !== 0 ? R : P.id - L.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var i = performance;
        e.unstable_now = function() {
            return i.now()
        }
    } else {
        var o = Date
          , a = o.now();
        e.unstable_now = function() {
            return o.now() - a
        }
    }
    var l = []
      , u = []
      , f = 1
      , d = null
      , h = 3
      , y = !1
      , x = !1
      , g = !1
      , k = typeof setTimeout == "function" ? setTimeout : null
      , p = typeof clearTimeout == "function" ? clearTimeout : null
      , m = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function v(P) {
        for (var L = n(u); L !== null; ) {
            if (L.callback === null)
                r(u);
            else if (L.startTime <= P)
                r(u),
                L.sortIndex = L.expirationTime,
                t(l, L);
            else
                break;
            L = n(u)
        }
    }
    function w(P) {
        if (g = !1,
        v(P),
        !x)
            if (n(l) !== null)
                x = !0,
                H(S);
            else {
                var L = n(u);
                L !== null && z(w, L.startTime - P)
            }
    }
    function S(P, L) {
        x = !1,
        g && (g = !1,
        p(E),
        E = -1),
        y = !0;
        var R = h;
        try {
            for (v(L),
            d = n(l); d !== null && (!(d.expirationTime > L) || P && !G()); ) {
                var W = d.callback;
                if (typeof W == "function") {
                    d.callback = null,
                    h = d.priorityLevel;
                    var J = W(d.expirationTime <= L);
                    L = e.unstable_now(),
                    typeof J == "function" ? d.callback = J : d === n(l) && r(l),
                    v(L)
                } else
                    r(l);
                d = n(l)
            }
            if (d !== null)
                var O = !0;
            else {
                var $ = n(u);
                $ !== null && z(w, $.startTime - L),
                O = !1
            }
            return O
        } finally {
            d = null,
            h = R,
            y = !1
        }
    }
    var N = !1
      , j = null
      , E = -1
      , F = 5
      , M = -1;
    function G() {
        return !(e.unstable_now() - M < F)
    }
    function be() {
        if (j !== null) {
            var P = e.unstable_now();
            M = P;
            var L = !0;
            try {
                L = j(!0, P)
            } finally {
                L ? fe() : (N = !1,
                j = null)
            }
        } else
            N = !1
    }
    var fe;
    if (typeof m == "function")
        fe = function() {
            m(be)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var he = new MessageChannel
          , dt = he.port2;
        he.port1.onmessage = be,
        fe = function() {
            dt.postMessage(null)
        }
    } else
        fe = function() {
            k(be, 0)
        }
        ;
    function H(P) {
        j = P,
        N || (N = !0,
        fe())
    }
    function z(P, L) {
        E = k(function() {
            P(e.unstable_now())
        }, L)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(P) {
        P.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        x || y || (x = !0,
        H(S))
    }
    ,
    e.unstable_forceFrameRate = function(P) {
        0 > P || 125 < P ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : F = 0 < P ? Math.floor(1e3 / P) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return h
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(l)
    }
    ,
    e.unstable_next = function(P) {
        switch (h) {
        case 1:
        case 2:
        case 3:
            var L = 3;
            break;
        default:
            L = h
        }
        var R = h;
        h = L;
        try {
            return P()
        } finally {
            h = R
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(P, L) {
        switch (P) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            P = 3
        }
        var R = h;
        h = P;
        try {
            return L()
        } finally {
            h = R
        }
    }
    ,
    e.unstable_scheduleCallback = function(P, L, R) {
        var W = e.unstable_now();
        switch (typeof R == "object" && R !== null ? (R = R.delay,
        R = typeof R == "number" && 0 < R ? W + R : W) : R = W,
        P) {
        case 1:
            var J = -1;
            break;
        case 2:
            J = 250;
            break;
        case 5:
            J = 1073741823;
            break;
        case 4:
            J = 1e4;
            break;
        default:
            J = 5e3
        }
        return J = R + J,
        P = {
            id: f++,
            callback: L,
            priorityLevel: P,
            startTime: R,
            expirationTime: J,
            sortIndex: -1
        },
        R > W ? (P.sortIndex = R,
        t(u, P),
        n(l) === null && P === n(u) && (g ? (p(E),
        E = -1) : g = !0,
        z(w, R - W))) : (P.sortIndex = J,
        t(l, P),
        x || y || (x = !0,
        H(S))),
        P
    }
    ,
    e.unstable_shouldYield = G,
    e.unstable_wrapCallback = function(P) {
        var L = h;
        return function() {
            var R = h;
            h = L;
            try {
                return P.apply(this, arguments)
            } finally {
                h = R
            }
        }
    }
}
)(Gp);
Yp.exports = Gp;
var Qx = Yp.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jx = b
  , at = Qx;
function T(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var Xp = new Set
  , As = {};
function rr(e, t) {
    Mr(e, t),
    Mr(e + "Capture", t)
}
function Mr(e, t) {
    for (As[e] = t,
    e = 0; e < t.length; e++)
        Xp.add(t[e])
}
var en = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , pl = Object.prototype.hasOwnProperty
  , Zx = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , Vd = {}
  , Id = {};
function ev(e) {
    return pl.call(Id, e) ? !0 : pl.call(Vd, e) ? !1 : Zx.test(e) ? Id[e] = !0 : (Vd[e] = !0,
    !1)
}
function tv(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function nv(e, t, n, r) {
    if (t === null || typeof t > "u" || tv(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function We(e, t, n, r, s, i, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = s,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = i,
    this.removeEmptyString = o
}
var Ae = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Ae[e] = new We(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    Ae[t] = new We(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Ae[e] = new We(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Ae[e] = new We(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Ae[e] = new We(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Ae[e] = new We(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    Ae[e] = new We(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    Ae[e] = new We(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    Ae[e] = new We(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var Iu = /[\-:]([a-z])/g;
function Fu(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(Iu, Fu);
    Ae[t] = new We(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Iu, Fu);
    Ae[t] = new We(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Iu, Fu);
    Ae[t] = new We(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    Ae[e] = new We(e,1,!1,e.toLowerCase(),null,!1,!1)
});
Ae.xlinkHref = new We("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    Ae[e] = new We(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function Bu(e, t, n, r) {
    var s = Ae.hasOwnProperty(t) ? Ae[t] : null;
    (s !== null ? s.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (nv(t, n, s, r) && (n = null),
    r || s === null ? ev(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : s.mustUseProperty ? e[s.propertyName] = n === null ? s.type === 3 ? !1 : "" : n : (t = s.attributeName,
    r = s.attributeNamespace,
    n === null ? e.removeAttribute(t) : (s = s.type,
    n = s === 3 || s === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var on = Jx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , ki = Symbol.for("react.element")
  , dr = Symbol.for("react.portal")
  , fr = Symbol.for("react.fragment")
  , zu = Symbol.for("react.strict_mode")
  , ml = Symbol.for("react.profiler")
  , Qp = Symbol.for("react.provider")
  , Jp = Symbol.for("react.context")
  , Uu = Symbol.for("react.forward_ref")
  , gl = Symbol.for("react.suspense")
  , yl = Symbol.for("react.suspense_list")
  , $u = Symbol.for("react.memo")
  , dn = Symbol.for("react.lazy")
  , Zp = Symbol.for("react.offscreen")
  , Fd = Symbol.iterator;
function ns(e) {
    return e === null || typeof e != "object" ? null : (e = Fd && e[Fd] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var ue = Object.assign, Na;
function fs(e) {
    if (Na === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            Na = t && t[1] || ""
        }
    return `
` + Na + e
}
var Ea = !1;
function ja(e, t) {
    if (!e || Ea)
        return "";
    Ea = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var s = u.stack.split(`
`), i = r.stack.split(`
`), o = s.length - 1, a = i.length - 1; 1 <= o && 0 <= a && s[o] !== i[a]; )
                a--;
            for (; 1 <= o && 0 <= a; o--,
            a--)
                if (s[o] !== i[a]) {
                    if (o !== 1 || a !== 1)
                        do
                            if (o--,
                            a--,
                            0 > a || s[o] !== i[a]) {
                                var l = `
` + s[o].replace(" at new ", " at ");
                                return e.displayName && l.includes("<anonymous>") && (l = l.replace("<anonymous>", e.displayName)),
                                l
                            }
                        while (1 <= o && 0 <= a);
                    break
                }
        }
    } finally {
        Ea = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? fs(e) : ""
}
function rv(e) {
    switch (e.tag) {
    case 5:
        return fs(e.type);
    case 16:
        return fs("Lazy");
    case 13:
        return fs("Suspense");
    case 19:
        return fs("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = ja(e.type, !1),
        e;
    case 11:
        return e = ja(e.type.render, !1),
        e;
    case 1:
        return e = ja(e.type, !0),
        e;
    default:
        return ""
    }
}
function xl(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case fr:
        return "Fragment";
    case dr:
        return "Portal";
    case ml:
        return "Profiler";
    case zu:
        return "StrictMode";
    case gl:
        return "Suspense";
    case yl:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case Jp:
            return (e.displayName || "Context") + ".Consumer";
        case Qp:
            return (e._context.displayName || "Context") + ".Provider";
        case Uu:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case $u:
            return t = e.displayName || null,
            t !== null ? t : xl(e.type) || "Memo";
        case dn:
            t = e._payload,
            e = e._init;
            try {
                return xl(e(t))
            } catch {}
        }
    return null
}
function sv(e) {
    var t = e.type;
    switch (e.tag) {
    case 24:
        return "Cache";
    case 9:
        return (t.displayName || "Context") + ".Consumer";
    case 10:
        return (t._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return t;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return xl(t);
    case 8:
        return t === zu ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function jn(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function em(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function iv(e) {
    var t = em(e) ? "checked" : "value"
      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var s = n.get
          , i = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return s.call(this)
            },
            set: function(o) {
                r = "" + o,
                i.call(this, o)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(o) {
                r = "" + o
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function bi(e) {
    e._valueTracker || (e._valueTracker = iv(e))
}
function tm(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = em(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function ao(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function vl(e, t) {
    var n = t.checked;
    return ue({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function Bd(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = jn(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function nm(e, t) {
    t = t.checked,
    t != null && Bu(e, "checked", t, !1)
}
function wl(e, t) {
    nm(e, t);
    var n = jn(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? kl(e, t.type, n) : t.hasOwnProperty("defaultValue") && kl(e, t.type, jn(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function zd(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        n || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function kl(e, t, n) {
    (t !== "number" || ao(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var hs = Array.isArray;
function Tr(e, t, n, r) {
    if (e = e.options,
    t) {
        t = {};
        for (var s = 0; s < n.length; s++)
            t["$" + n[s]] = !0;
        for (n = 0; n < e.length; n++)
            s = t.hasOwnProperty("$" + e[n].value),
            e[n].selected !== s && (e[n].selected = s),
            s && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + jn(n),
        t = null,
        s = 0; s < e.length; s++) {
            if (e[s].value === n) {
                e[s].selected = !0,
                r && (e[s].defaultSelected = !0);
                return
            }
            t !== null || e[s].disabled || (t = e[s])
        }
        t !== null && (t.selected = !0)
    }
}
function bl(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(T(91));
    return ue({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function Ud(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(T(92));
            if (hs(n)) {
                if (1 < n.length)
                    throw Error(T(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
        n = t
    }
    e._wrapperState = {
        initialValue: jn(n)
    }
}
function rm(e, t) {
    var n = jn(t.value)
      , r = jn(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function $d(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function sm(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function Sl(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? sm(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Si, im = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, s) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, s)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (Si = Si || document.createElement("div"),
        Si.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = Si.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function Ds(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var vs = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , ov = ["Webkit", "ms", "Moz", "O"];
Object.keys(vs).forEach(function(e) {
    ov.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        vs[t] = vs[e]
    })
});
function om(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || vs.hasOwnProperty(e) && vs[e] ? ("" + t).trim() : t + "px"
}
function am(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , s = om(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, s) : e[n] = s
        }
}
var av = ue({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function Cl(e, t) {
    if (t) {
        if (av[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(T(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(T(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(T(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(T(62))
    }
}
function Nl(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
    switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
        return !1;
    default:
        return !0
    }
}
var El = null;
function Hu(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var jl = null
  , Pr = null
  , _r = null;
function Hd(e) {
    if (e = ii(e)) {
        if (typeof jl != "function")
            throw Error(T(280));
        var t = e.stateNode;
        t && (t = Ko(t),
        jl(e.stateNode, e.type, t))
    }
}
function lm(e) {
    Pr ? _r ? _r.push(e) : _r = [e] : Pr = e
}
function um() {
    if (Pr) {
        var e = Pr
          , t = _r;
        if (_r = Pr = null,
        Hd(e),
        t)
            for (e = 0; e < t.length; e++)
                Hd(t[e])
    }
}
function cm(e, t) {
    return e(t)
}
function dm() {}
var Ta = !1;
function fm(e, t, n) {
    if (Ta)
        return e(t, n);
    Ta = !0;
    try {
        return cm(e, t, n)
    } finally {
        Ta = !1,
        (Pr !== null || _r !== null) && (dm(),
        um())
    }
}
function Ms(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = Ko(n);
    if (r === null)
        return null;
    n = r[t];
    e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
        (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error(T(231, t, typeof n));
    return n
}
var Tl = !1;
if (en)
    try {
        var rs = {};
        Object.defineProperty(rs, "passive", {
            get: function() {
                Tl = !0
            }
        }),
        window.addEventListener("test", rs, rs),
        window.removeEventListener("test", rs, rs)
    } catch {
        Tl = !1
    }
function lv(e, t, n, r, s, i, o, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (f) {
        this.onError(f)
    }
}
var ws = !1
  , lo = null
  , uo = !1
  , Pl = null
  , uv = {
    onError: function(e) {
        ws = !0,
        lo = e
    }
};
function cv(e, t, n, r, s, i, o, a, l) {
    ws = !1,
    lo = null,
    lv.apply(uv, arguments)
}
function dv(e, t, n, r, s, i, o, a, l) {
    if (cv.apply(this, arguments),
    ws) {
        if (ws) {
            var u = lo;
            ws = !1,
            lo = null
        } else
            throw Error(T(198));
        uo || (uo = !0,
        Pl = u)
    }
}
function sr(e) {
    var t = e
      , n = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (n = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function hm(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function Wd(e) {
    if (sr(e) !== e)
        throw Error(T(188))
}
function fv(e) {
    var t = e.alternate;
    if (!t) {
        if (t = sr(e),
        t === null)
            throw Error(T(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ; ) {
        var s = n.return;
        if (s === null)
            break;
        var i = s.alternate;
        if (i === null) {
            if (r = s.return,
            r !== null) {
                n = r;
                continue
            }
            break
        }
        if (s.child === i.child) {
            for (i = s.child; i; ) {
                if (i === n)
                    return Wd(s),
                    e;
                if (i === r)
                    return Wd(s),
                    t;
                i = i.sibling
            }
            throw Error(T(188))
        }
        if (n.return !== r.return)
            n = s,
            r = i;
        else {
            for (var o = !1, a = s.child; a; ) {
                if (a === n) {
                    o = !0,
                    n = s,
                    r = i;
                    break
                }
                if (a === r) {
                    o = !0,
                    r = s,
                    n = i;
                    break
                }
                a = a.sibling
            }
            if (!o) {
                for (a = i.child; a; ) {
                    if (a === n) {
                        o = !0,
                        n = i,
                        r = s;
                        break
                    }
                    if (a === r) {
                        o = !0,
                        r = i,
                        n = s;
                        break
                    }
                    a = a.sibling
                }
                if (!o)
                    throw Error(T(189))
            }
        }
        if (n.alternate !== r)
            throw Error(T(190))
    }
    if (n.tag !== 3)
        throw Error(T(188));
    return n.stateNode.current === n ? e : t
}
function pm(e) {
    return e = fv(e),
    e !== null ? mm(e) : null
}
function mm(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = mm(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var gm = at.unstable_scheduleCallback
  , Kd = at.unstable_cancelCallback
  , hv = at.unstable_shouldYield
  , pv = at.unstable_requestPaint
  , ge = at.unstable_now
  , mv = at.unstable_getCurrentPriorityLevel
  , Wu = at.unstable_ImmediatePriority
  , ym = at.unstable_UserBlockingPriority
  , co = at.unstable_NormalPriority
  , gv = at.unstable_LowPriority
  , xm = at.unstable_IdlePriority
  , Uo = null
  , It = null;
function yv(e) {
    if (It && typeof It.onCommitFiberRoot == "function")
        try {
            It.onCommitFiberRoot(Uo, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var _t = Math.clz32 ? Math.clz32 : wv
  , xv = Math.log
  , vv = Math.LN2;
function wv(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (xv(e) / vv | 0) | 0
}
var Ci = 64
  , Ni = 4194304;
function ps(e) {
    switch (e & -e) {
    case 1:
        return 1;
    case 2:
        return 2;
    case 4:
        return 4;
    case 8:
        return 8;
    case 16:
        return 16;
    case 32:
        return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return e & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return e
    }
}
function fo(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , s = e.suspendedLanes
      , i = e.pingedLanes
      , o = n & 268435455;
    if (o !== 0) {
        var a = o & ~s;
        a !== 0 ? r = ps(a) : (i &= o,
        i !== 0 && (r = ps(i)))
    } else
        o = n & ~s,
        o !== 0 ? r = ps(o) : i !== 0 && (r = ps(i));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & s) && (s = r & -r,
    i = t & -t,
    s >= i || s === 16 && (i & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= r; 0 < t; )
            n = 31 - _t(t),
            s = 1 << n,
            r |= e[n],
            t &= ~s;
    return r
}
function kv(e, t) {
    switch (e) {
    case 1:
    case 2:
    case 4:
        return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function bv(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, s = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
        var o = 31 - _t(i)
          , a = 1 << o
          , l = s[o];
        l === -1 ? (!(a & n) || a & r) && (s[o] = kv(a, t)) : l <= t && (e.expiredLanes |= a),
        i &= ~a
    }
}
function _l(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function vm() {
    var e = Ci;
    return Ci <<= 1,
    !(Ci & 4194240) && (Ci = 64),
    e
}
function Pa(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function ri(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - _t(t),
    e[t] = n
}
function Sv(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
        var s = 31 - _t(n)
          , i = 1 << s;
        t[s] = 0,
        r[s] = -1,
        e[s] = -1,
        n &= ~i
    }
}
function Ku(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - _t(n)
          , s = 1 << r;
        s & t | e[r] & t && (e[r] |= t),
        n &= ~s
    }
}
var Q = 0;
function wm(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var km, qu, bm, Sm, Cm, Rl = !1, Ei = [], xn = null, vn = null, wn = null, Ls = new Map, Os = new Map, hn = [], Cv = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function qd(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        xn = null;
        break;
    case "dragenter":
    case "dragleave":
        vn = null;
        break;
    case "mouseover":
    case "mouseout":
        wn = null;
        break;
    case "pointerover":
    case "pointerout":
        Ls.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        Os.delete(t.pointerId)
    }
}
function ss(e, t, n, r, s, i) {
    return e === null || e.nativeEvent !== i ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [s]
    },
    t !== null && (t = ii(t),
    t !== null && qu(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    s !== null && t.indexOf(s) === -1 && t.push(s),
    e)
}
function Nv(e, t, n, r, s) {
    switch (t) {
    case "focusin":
        return xn = ss(xn, e, t, n, r, s),
        !0;
    case "dragenter":
        return vn = ss(vn, e, t, n, r, s),
        !0;
    case "mouseover":
        return wn = ss(wn, e, t, n, r, s),
        !0;
    case "pointerover":
        var i = s.pointerId;
        return Ls.set(i, ss(Ls.get(i) || null, e, t, n, r, s)),
        !0;
    case "gotpointercapture":
        return i = s.pointerId,
        Os.set(i, ss(Os.get(i) || null, e, t, n, r, s)),
        !0
    }
    return !1
}
function Nm(e) {
    var t = Un(e.target);
    if (t !== null) {
        var n = sr(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = hm(n),
                t !== null) {
                    e.blockedOn = t,
                    Cm(e.priority, function() {
                        bm(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function Wi(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var n = Al(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            El = r,
            n.target.dispatchEvent(r),
            El = null
        } else
            return t = ii(n),
            t !== null && qu(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function Yd(e, t, n) {
    Wi(e) && n.delete(t)
}
function Ev() {
    Rl = !1,
    xn !== null && Wi(xn) && (xn = null),
    vn !== null && Wi(vn) && (vn = null),
    wn !== null && Wi(wn) && (wn = null),
    Ls.forEach(Yd),
    Os.forEach(Yd)
}
function is(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    Rl || (Rl = !0,
    at.unstable_scheduleCallback(at.unstable_NormalPriority, Ev)))
}
function Vs(e) {
    function t(s) {
        return is(s, e)
    }
    if (0 < Ei.length) {
        is(Ei[0], e);
        for (var n = 1; n < Ei.length; n++) {
            var r = Ei[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (xn !== null && is(xn, e),
    vn !== null && is(vn, e),
    wn !== null && is(wn, e),
    Ls.forEach(t),
    Os.forEach(t),
    n = 0; n < hn.length; n++)
        r = hn[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < hn.length && (n = hn[0],
    n.blockedOn === null); )
        Nm(n),
        n.blockedOn === null && hn.shift()
}
var Rr = on.ReactCurrentBatchConfig
  , ho = !0;
function jv(e, t, n, r) {
    var s = Q
      , i = Rr.transition;
    Rr.transition = null;
    try {
        Q = 1,
        Yu(e, t, n, r)
    } finally {
        Q = s,
        Rr.transition = i
    }
}
function Tv(e, t, n, r) {
    var s = Q
      , i = Rr.transition;
    Rr.transition = null;
    try {
        Q = 4,
        Yu(e, t, n, r)
    } finally {
        Q = s,
        Rr.transition = i
    }
}
function Yu(e, t, n, r) {
    if (ho) {
        var s = Al(e, t, n, r);
        if (s === null)
            Fa(e, t, r, po, n),
            qd(e, r);
        else if (Nv(s, e, t, n, r))
            r.stopPropagation();
        else if (qd(e, r),
        t & 4 && -1 < Cv.indexOf(e)) {
            for (; s !== null; ) {
                var i = ii(s);
                if (i !== null && km(i),
                i = Al(e, t, n, r),
                i === null && Fa(e, t, r, po, n),
                i === s)
                    break;
                s = i
            }
            s !== null && r.stopPropagation()
        } else
            Fa(e, t, r, null, n)
    }
}
var po = null;
function Al(e, t, n, r) {
    if (po = null,
    e = Hu(r),
    e = Un(e),
    e !== null)
        if (t = sr(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = hm(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return po = e,
    null
}
function Em(e) {
    switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
        return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch (mv()) {
        case Wu:
            return 1;
        case ym:
            return 4;
        case co:
        case gv:
            return 16;
        case xm:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var mn = null
  , Gu = null
  , Ki = null;
function jm() {
    if (Ki)
        return Ki;
    var e, t = Gu, n = t.length, r, s = "value"in mn ? mn.value : mn.textContent, i = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++)
        ;
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === s[i - r]; r++)
        ;
    return Ki = s.slice(e, 1 < r ? 1 - r : void 0)
}
function qi(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function ji() {
    return !0
}
function Gd() {
    return !1
}
function ct(e) {
    function t(n, r, s, i, o) {
        this._reactName = n,
        this._targetInst = s,
        this.type = r,
        this.nativeEvent = i,
        this.target = o,
        this.currentTarget = null;
        for (var a in e)
            e.hasOwnProperty(a) && (n = e[a],
            this[a] = n ? n(i) : i[a]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ji : Gd,
        this.isPropagationStopped = Gd,
        this
    }
    return ue(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = ji)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = ji)
        },
        persist: function() {},
        isPersistent: ji
    }),
    t
}
var Kr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, Xu = ct(Kr), si = ue({}, Kr, {
    view: 0,
    detail: 0
}), Pv = ct(si), _a, Ra, os, $o = ue({}, si, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Qu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== os && (os && e.type === "mousemove" ? (_a = e.screenX - os.screenX,
        Ra = e.screenY - os.screenY) : Ra = _a = 0,
        os = e),
        _a)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : Ra
    }
}), Xd = ct($o), _v = ue({}, $o, {
    dataTransfer: 0
}), Rv = ct(_v), Av = ue({}, si, {
    relatedTarget: 0
}), Aa = ct(Av), Dv = ue({}, Kr, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), Mv = ct(Dv), Lv = ue({}, Kr, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), Ov = ct(Lv), Vv = ue({}, Kr, {
    data: 0
}), Qd = ct(Vv), Iv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
}, Fv = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
}, Bv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function zv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Bv[e]) ? !!t[e] : !1
}
function Qu() {
    return zv
}
var Uv = ue({}, si, {
    key: function(e) {
        if (e.key) {
            var t = Iv[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = qi(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Fv[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Qu,
    charCode: function(e) {
        return e.type === "keypress" ? qi(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? qi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , $v = ct(Uv)
  , Hv = ue({}, $o, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
})
  , Jd = ct(Hv)
  , Wv = ue({}, si, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Qu
})
  , Kv = ct(Wv)
  , qv = ue({}, Kr, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , Yv = ct(qv)
  , Gv = ue({}, $o, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , Xv = ct(Gv)
  , Qv = [9, 13, 27, 32]
  , Ju = en && "CompositionEvent"in window
  , ks = null;
en && "documentMode"in document && (ks = document.documentMode);
var Jv = en && "TextEvent"in window && !ks
  , Tm = en && (!Ju || ks && 8 < ks && 11 >= ks)
  , Zd = " "
  , ef = !1;
function Pm(e, t) {
    switch (e) {
    case "keyup":
        return Qv.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function _m(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var hr = !1;
function Zv(e, t) {
    switch (e) {
    case "compositionend":
        return _m(t);
    case "keypress":
        return t.which !== 32 ? null : (ef = !0,
        Zd);
    case "textInput":
        return e = t.data,
        e === Zd && ef ? null : e;
    default:
        return null
    }
}
function ew(e, t) {
    if (hr)
        return e === "compositionend" || !Ju && Pm(e, t) ? (e = jm(),
        Ki = Gu = mn = null,
        hr = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return Tm && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var tw = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};
function tf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!tw[e.type] : t === "textarea"
}
function Rm(e, t, n, r) {
    lm(r),
    t = mo(t, "onChange"),
    0 < t.length && (n = new Xu("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var bs = null
  , Is = null;
function nw(e) {
    Um(e, 0)
}
function Ho(e) {
    var t = gr(e);
    if (tm(t))
        return e
}
function rw(e, t) {
    if (e === "change")
        return t
}
var Am = !1;
if (en) {
    var Da;
    if (en) {
        var Ma = "oninput"in document;
        if (!Ma) {
            var nf = document.createElement("div");
            nf.setAttribute("oninput", "return;"),
            Ma = typeof nf.oninput == "function"
        }
        Da = Ma
    } else
        Da = !1;
    Am = Da && (!document.documentMode || 9 < document.documentMode)
}
function rf() {
    bs && (bs.detachEvent("onpropertychange", Dm),
    Is = bs = null)
}
function Dm(e) {
    if (e.propertyName === "value" && Ho(Is)) {
        var t = [];
        Rm(t, Is, e, Hu(e)),
        fm(nw, t)
    }
}
function sw(e, t, n) {
    e === "focusin" ? (rf(),
    bs = t,
    Is = n,
    bs.attachEvent("onpropertychange", Dm)) : e === "focusout" && rf()
}
function iw(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Ho(Is)
}
function ow(e, t) {
    if (e === "click")
        return Ho(t)
}
function aw(e, t) {
    if (e === "input" || e === "change")
        return Ho(t)
}
function lw(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var At = typeof Object.is == "function" ? Object.is : lw;
function Fs(e, t) {
    if (At(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var s = n[r];
        if (!pl.call(t, s) || !At(e[s], t[s]))
            return !1
    }
    return !0
}
function sf(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function of(e, t) {
    var n = sf(e);
    e = 0;
    for (var r; n; ) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
            e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n; ) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = sf(n)
    }
}
function Mm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Mm(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function Lm() {
    for (var e = window, t = ao(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = ao(e.document)
    }
    return t
}
function Zu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function uw(e) {
    var t = Lm()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Mm(n.ownerDocument.documentElement, n)) {
        if (r !== null && Zu(n)) {
            if (t = r.start,
            e = r.end,
            e === void 0 && (e = t),
            "selectionStart"in n)
                n.selectionStart = t,
                n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var s = n.textContent.length
                  , i = Math.min(r.start, s);
                r = r.end === void 0 ? i : Math.min(r.end, s),
                !e.extend && i > r && (s = r,
                r = i,
                i = s),
                s = of(n, i);
                var o = of(n, r);
                s && o && (e.rangeCount !== 1 || e.anchorNode !== s.node || e.anchorOffset !== s.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(),
                t.setStart(s.node, s.offset),
                e.removeAllRanges(),
                i > r ? (e.addRange(t),
                e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = n; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
        n = 0; n < t.length; n++)
            e = t[n],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var cw = en && "documentMode"in document && 11 >= document.documentMode
  , pr = null
  , Dl = null
  , Ss = null
  , Ml = !1;
function af(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ml || pr == null || pr !== ao(r) || (r = pr,
    "selectionStart"in r && Zu(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    Ss && Fs(Ss, r) || (Ss = r,
    r = mo(Dl, "onSelect"),
    0 < r.length && (t = new Xu("onSelect","select",null,t,n),
    e.push({
        event: t,
        listeners: r
    }),
    t.target = pr)))
}
function Ti(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var mr = {
    animationend: Ti("Animation", "AnimationEnd"),
    animationiteration: Ti("Animation", "AnimationIteration"),
    animationstart: Ti("Animation", "AnimationStart"),
    transitionend: Ti("Transition", "TransitionEnd")
}
  , La = {}
  , Om = {};
en && (Om = document.createElement("div").style,
"AnimationEvent"in window || (delete mr.animationend.animation,
delete mr.animationiteration.animation,
delete mr.animationstart.animation),
"TransitionEvent"in window || delete mr.transitionend.transition);
function Wo(e) {
    if (La[e])
        return La[e];
    if (!mr[e])
        return e;
    var t = mr[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Om)
            return La[e] = t[n];
    return e
}
var Vm = Wo("animationend")
  , Im = Wo("animationiteration")
  , Fm = Wo("animationstart")
  , Bm = Wo("transitionend")
  , zm = new Map
  , lf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Rn(e, t) {
    zm.set(e, t),
    rr(t, [e])
}
for (var Oa = 0; Oa < lf.length; Oa++) {
    var Va = lf[Oa]
      , dw = Va.toLowerCase()
      , fw = Va[0].toUpperCase() + Va.slice(1);
    Rn(dw, "on" + fw)
}
Rn(Vm, "onAnimationEnd");
Rn(Im, "onAnimationIteration");
Rn(Fm, "onAnimationStart");
Rn("dblclick", "onDoubleClick");
Rn("focusin", "onFocus");
Rn("focusout", "onBlur");
Rn(Bm, "onTransitionEnd");
Mr("onMouseEnter", ["mouseout", "mouseover"]);
Mr("onMouseLeave", ["mouseout", "mouseover"]);
Mr("onPointerEnter", ["pointerout", "pointerover"]);
Mr("onPointerLeave", ["pointerout", "pointerover"]);
rr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
rr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
rr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
rr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
rr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
rr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var ms = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , hw = new Set("cancel close invalid load scroll toggle".split(" ").concat(ms));
function uf(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    dv(r, t, void 0, e),
    e.currentTarget = null
}
function Um(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
          , s = r.event;
        r = r.listeners;
        e: {
            var i = void 0;
            if (t)
                for (var o = r.length - 1; 0 <= o; o--) {
                    var a = r[o]
                      , l = a.instance
                      , u = a.currentTarget;
                    if (a = a.listener,
                    l !== i && s.isPropagationStopped())
                        break e;
                    uf(s, a, u),
                    i = l
                }
            else
                for (o = 0; o < r.length; o++) {
                    if (a = r[o],
                    l = a.instance,
                    u = a.currentTarget,
                    a = a.listener,
                    l !== i && s.isPropagationStopped())
                        break e;
                    uf(s, a, u),
                    i = l
                }
        }
    }
    if (uo)
        throw e = Pl,
        uo = !1,
        Pl = null,
        e
}
function ee(e, t) {
    var n = t[Fl];
    n === void 0 && (n = t[Fl] = new Set);
    var r = e + "__bubble";
    n.has(r) || ($m(t, e, 2, !1),
    n.add(r))
}
function Ia(e, t, n) {
    var r = 0;
    t && (r |= 4),
    $m(n, e, r, t)
}
var Pi = "_reactListening" + Math.random().toString(36).slice(2);
function Bs(e) {
    if (!e[Pi]) {
        e[Pi] = !0,
        Xp.forEach(function(n) {
            n !== "selectionchange" && (hw.has(n) || Ia(n, !1, e),
            Ia(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Pi] || (t[Pi] = !0,
        Ia("selectionchange", !1, t))
    }
}
function $m(e, t, n, r) {
    switch (Em(t)) {
    case 1:
        var s = jv;
        break;
    case 4:
        s = Tv;
        break;
    default:
        s = Yu
    }
    n = s.bind(null, t, n, e),
    s = void 0,
    !Tl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0),
    r ? s !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: s
    }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
        passive: s
    }) : e.addEventListener(t, n, !1)
}
function Fa(e, t, n, r, s) {
    var i = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ; ) {
            if (r === null)
                return;
            var o = r.tag;
            if (o === 3 || o === 4) {
                var a = r.stateNode.containerInfo;
                if (a === s || a.nodeType === 8 && a.parentNode === s)
                    break;
                if (o === 4)
                    for (o = r.return; o !== null; ) {
                        var l = o.tag;
                        if ((l === 3 || l === 4) && (l = o.stateNode.containerInfo,
                        l === s || l.nodeType === 8 && l.parentNode === s))
                            return;
                        o = o.return
                    }
                for (; a !== null; ) {
                    if (o = Un(a),
                    o === null)
                        return;
                    if (l = o.tag,
                    l === 5 || l === 6) {
                        r = i = o;
                        continue e
                    }
                    a = a.parentNode
                }
            }
            r = r.return
        }
    fm(function() {
        var u = i
          , f = Hu(n)
          , d = [];
        e: {
            var h = zm.get(e);
            if (h !== void 0) {
                var y = Xu
                  , x = e;
                switch (e) {
                case "keypress":
                    if (qi(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    y = $v;
                    break;
                case "focusin":
                    x = "focus",
                    y = Aa;
                    break;
                case "focusout":
                    x = "blur",
                    y = Aa;
                    break;
                case "beforeblur":
                case "afterblur":
                    y = Aa;
                    break;
                case "click":
                    if (n.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    y = Xd;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    y = Rv;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    y = Kv;
                    break;
                case Vm:
                case Im:
                case Fm:
                    y = Mv;
                    break;
                case Bm:
                    y = Yv;
                    break;
                case "scroll":
                    y = Pv;
                    break;
                case "wheel":
                    y = Xv;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    y = Ov;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    y = Jd
                }
                var g = (t & 4) !== 0
                  , k = !g && e === "scroll"
                  , p = g ? h !== null ? h + "Capture" : null : h;
                g = [];
                for (var m = u, v; m !== null; ) {
                    v = m;
                    var w = v.stateNode;
                    if (v.tag === 5 && w !== null && (v = w,
                    p !== null && (w = Ms(m, p),
                    w != null && g.push(zs(m, w, v)))),
                    k)
                        break;
                    m = m.return
                }
                0 < g.length && (h = new y(h,x,null,n,f),
                d.push({
                    event: h,
                    listeners: g
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (h = e === "mouseover" || e === "pointerover",
                y = e === "mouseout" || e === "pointerout",
                h && n !== El && (x = n.relatedTarget || n.fromElement) && (Un(x) || x[tn]))
                    break e;
                if ((y || h) && (h = f.window === f ? f : (h = f.ownerDocument) ? h.defaultView || h.parentWindow : window,
                y ? (x = n.relatedTarget || n.toElement,
                y = u,
                x = x ? Un(x) : null,
                x !== null && (k = sr(x),
                x !== k || x.tag !== 5 && x.tag !== 6) && (x = null)) : (y = null,
                x = u),
                y !== x)) {
                    if (g = Xd,
                    w = "onMouseLeave",
                    p = "onMouseEnter",
                    m = "mouse",
                    (e === "pointerout" || e === "pointerover") && (g = Jd,
                    w = "onPointerLeave",
                    p = "onPointerEnter",
                    m = "pointer"),
                    k = y == null ? h : gr(y),
                    v = x == null ? h : gr(x),
                    h = new g(w,m + "leave",y,n,f),
                    h.target = k,
                    h.relatedTarget = v,
                    w = null,
                    Un(f) === u && (g = new g(p,m + "enter",x,n,f),
                    g.target = v,
                    g.relatedTarget = k,
                    w = g),
                    k = w,
                    y && x)
                        t: {
                            for (g = y,
                            p = x,
                            m = 0,
                            v = g; v; v = ur(v))
                                m++;
                            for (v = 0,
                            w = p; w; w = ur(w))
                                v++;
                            for (; 0 < m - v; )
                                g = ur(g),
                                m--;
                            for (; 0 < v - m; )
                                p = ur(p),
                                v--;
                            for (; m--; ) {
                                if (g === p || p !== null && g === p.alternate)
                                    break t;
                                g = ur(g),
                                p = ur(p)
                            }
                            g = null
                        }
                    else
                        g = null;
                    y !== null && cf(d, h, y, g, !1),
                    x !== null && k !== null && cf(d, k, x, g, !0)
                }
            }
            e: {
                if (h = u ? gr(u) : window,
                y = h.nodeName && h.nodeName.toLowerCase(),
                y === "select" || y === "input" && h.type === "file")
                    var S = rw;
                else if (tf(h))
                    if (Am)
                        S = aw;
                    else {
                        S = iw;
                        var N = sw
                    }
                else
                    (y = h.nodeName) && y.toLowerCase() === "input" && (h.type === "checkbox" || h.type === "radio") && (S = ow);
                if (S && (S = S(e, u))) {
                    Rm(d, S, n, f);
                    break e
                }
                N && N(e, h, u),
                e === "focusout" && (N = h._wrapperState) && N.controlled && h.type === "number" && kl(h, "number", h.value)
            }
            switch (N = u ? gr(u) : window,
            e) {
            case "focusin":
                (tf(N) || N.contentEditable === "true") && (pr = N,
                Dl = u,
                Ss = null);
                break;
            case "focusout":
                Ss = Dl = pr = null;
                break;
            case "mousedown":
                Ml = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                Ml = !1,
                af(d, n, f);
                break;
            case "selectionchange":
                if (cw)
                    break;
            case "keydown":
            case "keyup":
                af(d, n, f)
            }
            var j;
            if (Ju)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var E = "onCompositionStart";
                        break e;
                    case "compositionend":
                        E = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        E = "onCompositionUpdate";
                        break e
                    }
                    E = void 0
                }
            else
                hr ? Pm(e, n) && (E = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (E = "onCompositionStart");
            E && (Tm && n.locale !== "ko" && (hr || E !== "onCompositionStart" ? E === "onCompositionEnd" && hr && (j = jm()) : (mn = f,
            Gu = "value"in mn ? mn.value : mn.textContent,
            hr = !0)),
            N = mo(u, E),
            0 < N.length && (E = new Qd(E,e,null,n,f),
            d.push({
                event: E,
                listeners: N
            }),
            j ? E.data = j : (j = _m(n),
            j !== null && (E.data = j)))),
            (j = Jv ? Zv(e, n) : ew(e, n)) && (u = mo(u, "onBeforeInput"),
            0 < u.length && (f = new Qd("onBeforeInput","beforeinput",null,n,f),
            d.push({
                event: f,
                listeners: u
            }),
            f.data = j))
        }
        Um(d, t)
    })
}
function zs(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function mo(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var s = e
          , i = s.stateNode;
        s.tag === 5 && i !== null && (s = i,
        i = Ms(e, n),
        i != null && r.unshift(zs(e, i, s)),
        i = Ms(e, t),
        i != null && r.push(zs(e, i, s))),
        e = e.return
    }
    return r
}
function ur(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function cf(e, t, n, r, s) {
    for (var i = t._reactName, o = []; n !== null && n !== r; ) {
        var a = n
          , l = a.alternate
          , u = a.stateNode;
        if (l !== null && l === r)
            break;
        a.tag === 5 && u !== null && (a = u,
        s ? (l = Ms(n, i),
        l != null && o.unshift(zs(n, l, a))) : s || (l = Ms(n, i),
        l != null && o.push(zs(n, l, a)))),
        n = n.return
    }
    o.length !== 0 && e.push({
        event: t,
        listeners: o
    })
}
var pw = /\r\n?/g
  , mw = /\u0000|\uFFFD/g;
function df(e) {
    return (typeof e == "string" ? e : "" + e).replace(pw, `
`).replace(mw, "")
}
function _i(e, t, n) {
    if (t = df(t),
    df(e) !== t && n)
        throw Error(T(425))
}
function go() {}
var Ll = null
  , Ol = null;
function Vl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var Il = typeof setTimeout == "function" ? setTimeout : void 0
  , gw = typeof clearTimeout == "function" ? clearTimeout : void 0
  , ff = typeof Promise == "function" ? Promise : void 0
  , yw = typeof queueMicrotask == "function" ? queueMicrotask : typeof ff < "u" ? function(e) {
    return ff.resolve(null).then(e).catch(xw)
}
: Il;
function xw(e) {
    setTimeout(function() {
        throw e
    })
}
function Ba(e, t) {
    var n = t
      , r = 0;
    do {
        var s = n.nextSibling;
        if (e.removeChild(n),
        s && s.nodeType === 8)
            if (n = s.data,
            n === "/$") {
                if (r === 0) {
                    e.removeChild(s),
                    Vs(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = s
    } while (n);
    Vs(t)
}
function kn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function hf(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var qr = Math.random().toString(36).slice(2)
  , Vt = "__reactFiber$" + qr
  , Us = "__reactProps$" + qr
  , tn = "__reactContainer$" + qr
  , Fl = "__reactEvents$" + qr
  , vw = "__reactListeners$" + qr
  , ww = "__reactHandles$" + qr;
function Un(e) {
    var t = e[Vt];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[tn] || n[Vt]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = hf(e); e !== null; ) {
                    if (n = e[Vt])
                        return n;
                    e = hf(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function ii(e) {
    return e = e[Vt] || e[tn],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function gr(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(T(33))
}
function Ko(e) {
    return e[Us] || null
}
var Bl = []
  , yr = -1;
function An(e) {
    return {
        current: e
    }
}
function te(e) {
    0 > yr || (e.current = Bl[yr],
    Bl[yr] = null,
    yr--)
}
function Z(e, t) {
    yr++,
    Bl[yr] = e.current,
    e.current = t
}
var Tn = {}
  , Be = An(Tn)
  , Xe = An(!1)
  , Qn = Tn;
function Lr(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return Tn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var s = {}, i;
    for (i in n)
        s[i] = t[i];
    return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = s),
    s
}
function Qe(e) {
    return e = e.childContextTypes,
    e != null
}
function yo() {
    te(Xe),
    te(Be)
}
function pf(e, t, n) {
    if (Be.current !== Tn)
        throw Error(T(168));
    Z(Be, t),
    Z(Xe, n)
}
function Hm(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var s in r)
        if (!(s in t))
            throw Error(T(108, sv(e) || "Unknown", s));
    return ue({}, n, r)
}
function xo(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Tn,
    Qn = Be.current,
    Z(Be, e),
    Z(Xe, Xe.current),
    !0
}
function mf(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(T(169));
    n ? (e = Hm(e, t, Qn),
    r.__reactInternalMemoizedMergedChildContext = e,
    te(Xe),
    te(Be),
    Z(Be, e)) : te(Xe),
    Z(Xe, n)
}
var Yt = null
  , qo = !1
  , za = !1;
function Wm(e) {
    Yt === null ? Yt = [e] : Yt.push(e)
}
function kw(e) {
    qo = !0,
    Wm(e)
}
function Dn() {
    if (!za && Yt !== null) {
        za = !0;
        var e = 0
          , t = Q;
        try {
            var n = Yt;
            for (Q = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            Yt = null,
            qo = !1
        } catch (s) {
            throw Yt !== null && (Yt = Yt.slice(e + 1)),
            gm(Wu, Dn),
            s
        } finally {
            Q = t,
            za = !1
        }
    }
    return null
}
var xr = []
  , vr = 0
  , vo = null
  , wo = 0
  , yt = []
  , xt = 0
  , Jn = null
  , Gt = 1
  , Xt = "";
function In(e, t) {
    xr[vr++] = wo,
    xr[vr++] = vo,
    vo = e,
    wo = t
}
function Km(e, t, n) {
    yt[xt++] = Gt,
    yt[xt++] = Xt,
    yt[xt++] = Jn,
    Jn = e;
    var r = Gt;
    e = Xt;
    var s = 32 - _t(r) - 1;
    r &= ~(1 << s),
    n += 1;
    var i = 32 - _t(t) + s;
    if (30 < i) {
        var o = s - s % 5;
        i = (r & (1 << o) - 1).toString(32),
        r >>= o,
        s -= o,
        Gt = 1 << 32 - _t(t) + s | n << s | r,
        Xt = i + e
    } else
        Gt = 1 << i | n << s | r,
        Xt = e
}
function ec(e) {
    e.return !== null && (In(e, 1),
    Km(e, 1, 0))
}
function tc(e) {
    for (; e === vo; )
        vo = xr[--vr],
        xr[vr] = null,
        wo = xr[--vr],
        xr[vr] = null;
    for (; e === Jn; )
        Jn = yt[--xt],
        yt[xt] = null,
        Xt = yt[--xt],
        yt[xt] = null,
        Gt = yt[--xt],
        yt[xt] = null
}
var it = null
  , st = null
  , se = !1
  , Pt = null;
function qm(e, t) {
    var n = vt(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function gf(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        it = e,
        st = kn(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        it = e,
        st = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = Jn !== null ? {
            id: Gt,
            overflow: Xt
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = vt(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        it = e,
        st = null,
        !0) : !1;
    default:
        return !1
    }
}
function zl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function Ul(e) {
    if (se) {
        var t = st;
        if (t) {
            var n = t;
            if (!gf(e, t)) {
                if (zl(e))
                    throw Error(T(418));
                t = kn(n.nextSibling);
                var r = it;
                t && gf(e, t) ? qm(r, n) : (e.flags = e.flags & -4097 | 2,
                se = !1,
                it = e)
            }
        } else {
            if (zl(e))
                throw Error(T(418));
            e.flags = e.flags & -4097 | 2,
            se = !1,
            it = e
        }
    }
}
function yf(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    it = e
}
function Ri(e) {
    if (e !== it)
        return !1;
    if (!se)
        return yf(e),
        se = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !Vl(e.type, e.memoizedProps)),
    t && (t = st)) {
        if (zl(e))
            throw Ym(),
            Error(T(418));
        for (; t; )
            qm(e, t),
            t = kn(t.nextSibling)
    }
    if (yf(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(T(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            st = kn(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            st = null
        }
    } else
        st = it ? kn(e.stateNode.nextSibling) : null;
    return !0
}
function Ym() {
    for (var e = st; e; )
        e = kn(e.nextSibling)
}
function Or() {
    st = it = null,
    se = !1
}
function nc(e) {
    Pt === null ? Pt = [e] : Pt.push(e)
}
var bw = on.ReactCurrentBatchConfig;
function as(e, t, n) {
    if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
            n) {
                if (n.tag !== 1)
                    throw Error(T(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error(T(147, e));
            var s = r
              , i = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(o) {
                var a = s.refs;
                o === null ? delete a[i] : a[i] = o
            }
            ,
            t._stringRef = i,
            t)
        }
        if (typeof e != "string")
            throw Error(T(284));
        if (!n._owner)
            throw Error(T(290, e))
    }
    return e
}
function Ai(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(T(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function xf(e) {
    var t = e._init;
    return t(e._payload)
}
function Gm(e) {
    function t(p, m) {
        if (e) {
            var v = p.deletions;
            v === null ? (p.deletions = [m],
            p.flags |= 16) : v.push(m)
        }
    }
    function n(p, m) {
        if (!e)
            return null;
        for (; m !== null; )
            t(p, m),
            m = m.sibling;
        return null
    }
    function r(p, m) {
        for (p = new Map; m !== null; )
            m.key !== null ? p.set(m.key, m) : p.set(m.index, m),
            m = m.sibling;
        return p
    }
    function s(p, m) {
        return p = Nn(p, m),
        p.index = 0,
        p.sibling = null,
        p
    }
    function i(p, m, v) {
        return p.index = v,
        e ? (v = p.alternate,
        v !== null ? (v = v.index,
        v < m ? (p.flags |= 2,
        m) : v) : (p.flags |= 2,
        m)) : (p.flags |= 1048576,
        m)
    }
    function o(p) {
        return e && p.alternate === null && (p.flags |= 2),
        p
    }
    function a(p, m, v, w) {
        return m === null || m.tag !== 6 ? (m = Ya(v, p.mode, w),
        m.return = p,
        m) : (m = s(m, v),
        m.return = p,
        m)
    }
    function l(p, m, v, w) {
        var S = v.type;
        return S === fr ? f(p, m, v.props.children, w, v.key) : m !== null && (m.elementType === S || typeof S == "object" && S !== null && S.$$typeof === dn && xf(S) === m.type) ? (w = s(m, v.props),
        w.ref = as(p, m, v),
        w.return = p,
        w) : (w = eo(v.type, v.key, v.props, null, p.mode, w),
        w.ref = as(p, m, v),
        w.return = p,
        w)
    }
    function u(p, m, v, w) {
        return m === null || m.tag !== 4 || m.stateNode.containerInfo !== v.containerInfo || m.stateNode.implementation !== v.implementation ? (m = Ga(v, p.mode, w),
        m.return = p,
        m) : (m = s(m, v.children || []),
        m.return = p,
        m)
    }
    function f(p, m, v, w, S) {
        return m === null || m.tag !== 7 ? (m = Yn(v, p.mode, w, S),
        m.return = p,
        m) : (m = s(m, v),
        m.return = p,
        m)
    }
    function d(p, m, v) {
        if (typeof m == "string" && m !== "" || typeof m == "number")
            return m = Ya("" + m, p.mode, v),
            m.return = p,
            m;
        if (typeof m == "object" && m !== null) {
            switch (m.$$typeof) {
            case ki:
                return v = eo(m.type, m.key, m.props, null, p.mode, v),
                v.ref = as(p, null, m),
                v.return = p,
                v;
            case dr:
                return m = Ga(m, p.mode, v),
                m.return = p,
                m;
            case dn:
                var w = m._init;
                return d(p, w(m._payload), v)
            }
            if (hs(m) || ns(m))
                return m = Yn(m, p.mode, v, null),
                m.return = p,
                m;
            Ai(p, m)
        }
        return null
    }
    function h(p, m, v, w) {
        var S = m !== null ? m.key : null;
        if (typeof v == "string" && v !== "" || typeof v == "number")
            return S !== null ? null : a(p, m, "" + v, w);
        if (typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
            case ki:
                return v.key === S ? l(p, m, v, w) : null;
            case dr:
                return v.key === S ? u(p, m, v, w) : null;
            case dn:
                return S = v._init,
                h(p, m, S(v._payload), w)
            }
            if (hs(v) || ns(v))
                return S !== null ? null : f(p, m, v, w, null);
            Ai(p, v)
        }
        return null
    }
    function y(p, m, v, w, S) {
        if (typeof w == "string" && w !== "" || typeof w == "number")
            return p = p.get(v) || null,
            a(m, p, "" + w, S);
        if (typeof w == "object" && w !== null) {
            switch (w.$$typeof) {
            case ki:
                return p = p.get(w.key === null ? v : w.key) || null,
                l(m, p, w, S);
            case dr:
                return p = p.get(w.key === null ? v : w.key) || null,
                u(m, p, w, S);
            case dn:
                var N = w._init;
                return y(p, m, v, N(w._payload), S)
            }
            if (hs(w) || ns(w))
                return p = p.get(v) || null,
                f(m, p, w, S, null);
            Ai(m, w)
        }
        return null
    }
    function x(p, m, v, w) {
        for (var S = null, N = null, j = m, E = m = 0, F = null; j !== null && E < v.length; E++) {
            j.index > E ? (F = j,
            j = null) : F = j.sibling;
            var M = h(p, j, v[E], w);
            if (M === null) {
                j === null && (j = F);
                break
            }
            e && j && M.alternate === null && t(p, j),
            m = i(M, m, E),
            N === null ? S = M : N.sibling = M,
            N = M,
            j = F
        }
        if (E === v.length)
            return n(p, j),
            se && In(p, E),
            S;
        if (j === null) {
            for (; E < v.length; E++)
                j = d(p, v[E], w),
                j !== null && (m = i(j, m, E),
                N === null ? S = j : N.sibling = j,
                N = j);
            return se && In(p, E),
            S
        }
        for (j = r(p, j); E < v.length; E++)
            F = y(j, p, E, v[E], w),
            F !== null && (e && F.alternate !== null && j.delete(F.key === null ? E : F.key),
            m = i(F, m, E),
            N === null ? S = F : N.sibling = F,
            N = F);
        return e && j.forEach(function(G) {
            return t(p, G)
        }),
        se && In(p, E),
        S
    }
    function g(p, m, v, w) {
        var S = ns(v);
        if (typeof S != "function")
            throw Error(T(150));
        if (v = S.call(v),
        v == null)
            throw Error(T(151));
        for (var N = S = null, j = m, E = m = 0, F = null, M = v.next(); j !== null && !M.done; E++,
        M = v.next()) {
            j.index > E ? (F = j,
            j = null) : F = j.sibling;
            var G = h(p, j, M.value, w);
            if (G === null) {
                j === null && (j = F);
                break
            }
            e && j && G.alternate === null && t(p, j),
            m = i(G, m, E),
            N === null ? S = G : N.sibling = G,
            N = G,
            j = F
        }
        if (M.done)
            return n(p, j),
            se && In(p, E),
            S;
        if (j === null) {
            for (; !M.done; E++,
            M = v.next())
                M = d(p, M.value, w),
                M !== null && (m = i(M, m, E),
                N === null ? S = M : N.sibling = M,
                N = M);
            return se && In(p, E),
            S
        }
        for (j = r(p, j); !M.done; E++,
        M = v.next())
            M = y(j, p, E, M.value, w),
            M !== null && (e && M.alternate !== null && j.delete(M.key === null ? E : M.key),
            m = i(M, m, E),
            N === null ? S = M : N.sibling = M,
            N = M);
        return e && j.forEach(function(be) {
            return t(p, be)
        }),
        se && In(p, E),
        S
    }
    function k(p, m, v, w) {
        if (typeof v == "object" && v !== null && v.type === fr && v.key === null && (v = v.props.children),
        typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
            case ki:
                e: {
                    for (var S = v.key, N = m; N !== null; ) {
                        if (N.key === S) {
                            if (S = v.type,
                            S === fr) {
                                if (N.tag === 7) {
                                    n(p, N.sibling),
                                    m = s(N, v.props.children),
                                    m.return = p,
                                    p = m;
                                    break e
                                }
                            } else if (N.elementType === S || typeof S == "object" && S !== null && S.$$typeof === dn && xf(S) === N.type) {
                                n(p, N.sibling),
                                m = s(N, v.props),
                                m.ref = as(p, N, v),
                                m.return = p,
                                p = m;
                                break e
                            }
                            n(p, N);
                            break
                        } else
                            t(p, N);
                        N = N.sibling
                    }
                    v.type === fr ? (m = Yn(v.props.children, p.mode, w, v.key),
                    m.return = p,
                    p = m) : (w = eo(v.type, v.key, v.props, null, p.mode, w),
                    w.ref = as(p, m, v),
                    w.return = p,
                    p = w)
                }
                return o(p);
            case dr:
                e: {
                    for (N = v.key; m !== null; ) {
                        if (m.key === N)
                            if (m.tag === 4 && m.stateNode.containerInfo === v.containerInfo && m.stateNode.implementation === v.implementation) {
                                n(p, m.sibling),
                                m = s(m, v.children || []),
                                m.return = p,
                                p = m;
                                break e
                            } else {
                                n(p, m);
                                break
                            }
                        else
                            t(p, m);
                        m = m.sibling
                    }
                    m = Ga(v, p.mode, w),
                    m.return = p,
                    p = m
                }
                return o(p);
            case dn:
                return N = v._init,
                k(p, m, N(v._payload), w)
            }
            if (hs(v))
                return x(p, m, v, w);
            if (ns(v))
                return g(p, m, v, w);
            Ai(p, v)
        }
        return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v,
        m !== null && m.tag === 6 ? (n(p, m.sibling),
        m = s(m, v),
        m.return = p,
        p = m) : (n(p, m),
        m = Ya(v, p.mode, w),
        m.return = p,
        p = m),
        o(p)) : n(p, m)
    }
    return k
}
var Vr = Gm(!0)
  , Xm = Gm(!1)
  , ko = An(null)
  , bo = null
  , wr = null
  , rc = null;
function sc() {
    rc = wr = bo = null
}
function ic(e) {
    var t = ko.current;
    te(ko),
    e._currentValue = t
}
function $l(e, t, n) {
    for (; e !== null; ) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
            break;
        e = e.return
    }
}
function Ar(e, t) {
    bo = e,
    rc = wr = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (Ge = !0),
    e.firstContext = null)
}
function kt(e) {
    var t = e._currentValue;
    if (rc !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        wr === null) {
            if (bo === null)
                throw Error(T(308));
            wr = e,
            bo.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            wr = wr.next = e;
    return t
}
var $n = null;
function oc(e) {
    $n === null ? $n = [e] : $n.push(e)
}
function Qm(e, t, n, r) {
    var s = t.interleaved;
    return s === null ? (n.next = n,
    oc(t)) : (n.next = s.next,
    s.next = n),
    t.interleaved = n,
    nn(e, r)
}
function nn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        n = e.alternate,
        n !== null && (n.childLanes |= t),
        n = e,
        e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var fn = !1;
function ac(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function Jm(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function Qt(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function bn(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    Y & 2) {
        var s = r.pending;
        return s === null ? t.next = t : (t.next = s.next,
        s.next = t),
        r.pending = t,
        nn(e, n)
    }
    return s = r.interleaved,
    s === null ? (t.next = t,
    oc(r)) : (t.next = s.next,
    s.next = t),
    r.interleaved = t,
    nn(e, n)
}
function Yi(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        Ku(e, n)
    }
}
function vf(e, t) {
    var n = e.updateQueue
      , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
    n === r)) {
        var s = null
          , i = null;
        if (n = n.firstBaseUpdate,
        n !== null) {
            do {
                var o = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                i === null ? s = i = o : i = i.next = o,
                n = n.next
            } while (n !== null);
            i === null ? s = i = t : i = i.next = t
        } else
            s = i = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: s,
            lastBaseUpdate: i,
            shared: r.shared,
            effects: r.effects
        },
        e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function So(e, t, n, r) {
    var s = e.updateQueue;
    fn = !1;
    var i = s.firstBaseUpdate
      , o = s.lastBaseUpdate
      , a = s.shared.pending;
    if (a !== null) {
        s.shared.pending = null;
        var l = a
          , u = l.next;
        l.next = null,
        o === null ? i = u : o.next = u,
        o = l;
        var f = e.alternate;
        f !== null && (f = f.updateQueue,
        a = f.lastBaseUpdate,
        a !== o && (a === null ? f.firstBaseUpdate = u : a.next = u,
        f.lastBaseUpdate = l))
    }
    if (i !== null) {
        var d = s.baseState;
        o = 0,
        f = u = l = null,
        a = i;
        do {
            var h = a.lane
              , y = a.eventTime;
            if ((r & h) === h) {
                f !== null && (f = f.next = {
                    eventTime: y,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var x = e
                      , g = a;
                    switch (h = t,
                    y = n,
                    g.tag) {
                    case 1:
                        if (x = g.payload,
                        typeof x == "function") {
                            d = x.call(y, d, h);
                            break e
                        }
                        d = x;
                        break e;
                    case 3:
                        x.flags = x.flags & -65537 | 128;
                    case 0:
                        if (x = g.payload,
                        h = typeof x == "function" ? x.call(y, d, h) : x,
                        h == null)
                            break e;
                        d = ue({}, d, h);
                        break e;
                    case 2:
                        fn = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64,
                h = s.effects,
                h === null ? s.effects = [a] : h.push(a))
            } else
                y = {
                    eventTime: y,
                    lane: h,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                },
                f === null ? (u = f = y,
                l = d) : f = f.next = y,
                o |= h;
            if (a = a.next,
            a === null) {
                if (a = s.shared.pending,
                a === null)
                    break;
                h = a,
                a = h.next,
                h.next = null,
                s.lastBaseUpdate = h,
                s.shared.pending = null
            }
        } while (!0);
        if (f === null && (l = d),
        s.baseState = l,
        s.firstBaseUpdate = u,
        s.lastBaseUpdate = f,
        t = s.shared.interleaved,
        t !== null) {
            s = t;
            do
                o |= s.lane,
                s = s.next;
            while (s !== t)
        } else
            i === null && (s.shared.lanes = 0);
        er |= o,
        e.lanes = o,
        e.memoizedState = d
    }
}
function wf(e, t, n) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
              , s = r.callback;
            if (s !== null) {
                if (r.callback = null,
                r = n,
                typeof s != "function")
                    throw Error(T(191, s));
                s.call(r)
            }
        }
}
var oi = {}
  , Ft = An(oi)
  , $s = An(oi)
  , Hs = An(oi);
function Hn(e) {
    if (e === oi)
        throw Error(T(174));
    return e
}
function lc(e, t) {
    switch (Z(Hs, t),
    Z($s, e),
    Z(Ft, oi),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Sl(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = Sl(t, e)
    }
    te(Ft),
    Z(Ft, t)
}
function Ir() {
    te(Ft),
    te($s),
    te(Hs)
}
function Zm(e) {
    Hn(Hs.current);
    var t = Hn(Ft.current)
      , n = Sl(t, e.type);
    t !== n && (Z($s, e),
    Z(Ft, n))
}
function uc(e) {
    $s.current === e && (te(Ft),
    te($s))
}
var oe = An(0);
function Co(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
            n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var Ua = [];
function cc() {
    for (var e = 0; e < Ua.length; e++)
        Ua[e]._workInProgressVersionPrimary = null;
    Ua.length = 0
}
var Gi = on.ReactCurrentDispatcher
  , $a = on.ReactCurrentBatchConfig
  , Zn = 0
  , le = null
  , Se = null
  , Ee = null
  , No = !1
  , Cs = !1
  , Ws = 0
  , Sw = 0;
function Me() {
    throw Error(T(321))
}
function dc(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!At(e[n], t[n]))
            return !1;
    return !0
}
function fc(e, t, n, r, s, i) {
    if (Zn = i,
    le = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    Gi.current = e === null || e.memoizedState === null ? jw : Tw,
    e = n(r, s),
    Cs) {
        i = 0;
        do {
            if (Cs = !1,
            Ws = 0,
            25 <= i)
                throw Error(T(301));
            i += 1,
            Ee = Se = null,
            t.updateQueue = null,
            Gi.current = Pw,
            e = n(r, s)
        } while (Cs)
    }
    if (Gi.current = Eo,
    t = Se !== null && Se.next !== null,
    Zn = 0,
    Ee = Se = le = null,
    No = !1,
    t)
        throw Error(T(300));
    return e
}
function hc() {
    var e = Ws !== 0;
    return Ws = 0,
    e
}
function Ot() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return Ee === null ? le.memoizedState = Ee = e : Ee = Ee.next = e,
    Ee
}
function bt() {
    if (Se === null) {
        var e = le.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = Se.next;
    var t = Ee === null ? le.memoizedState : Ee.next;
    if (t !== null)
        Ee = t,
        Se = e;
    else {
        if (e === null)
            throw Error(T(310));
        Se = e,
        e = {
            memoizedState: Se.memoizedState,
            baseState: Se.baseState,
            baseQueue: Se.baseQueue,
            queue: Se.queue,
            next: null
        },
        Ee === null ? le.memoizedState = Ee = e : Ee = Ee.next = e
    }
    return Ee
}
function Ks(e, t) {
    return typeof t == "function" ? t(e) : t
}
function Ha(e) {
    var t = bt()
      , n = t.queue;
    if (n === null)
        throw Error(T(311));
    n.lastRenderedReducer = e;
    var r = Se
      , s = r.baseQueue
      , i = n.pending;
    if (i !== null) {
        if (s !== null) {
            var o = s.next;
            s.next = i.next,
            i.next = o
        }
        r.baseQueue = s = i,
        n.pending = null
    }
    if (s !== null) {
        i = s.next,
        r = r.baseState;
        var a = o = null
          , l = null
          , u = i;
        do {
            var f = u.lane;
            if ((Zn & f) === f)
                l !== null && (l = l.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var d = {
                    lane: f,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                l === null ? (a = l = d,
                o = r) : l = l.next = d,
                le.lanes |= f,
                er |= f
            }
            u = u.next
        } while (u !== null && u !== i);
        l === null ? o = r : l.next = a,
        At(r, t.memoizedState) || (Ge = !0),
        t.memoizedState = r,
        t.baseState = o,
        t.baseQueue = l,
        n.lastRenderedState = r
    }
    if (e = n.interleaved,
    e !== null) {
        s = e;
        do
            i = s.lane,
            le.lanes |= i,
            er |= i,
            s = s.next;
        while (s !== e)
    } else
        s === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function Wa(e) {
    var t = bt()
      , n = t.queue;
    if (n === null)
        throw Error(T(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
      , s = n.pending
      , i = t.memoizedState;
    if (s !== null) {
        n.pending = null;
        var o = s = s.next;
        do
            i = e(i, o.action),
            o = o.next;
        while (o !== s);
        At(i, t.memoizedState) || (Ge = !0),
        t.memoizedState = i,
        t.baseQueue === null && (t.baseState = i),
        n.lastRenderedState = i
    }
    return [i, r]
}
function e0() {}
function t0(e, t) {
    var n = le
      , r = bt()
      , s = t()
      , i = !At(r.memoizedState, s);
    if (i && (r.memoizedState = s,
    Ge = !0),
    r = r.queue,
    pc(s0.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || Ee !== null && Ee.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        qs(9, r0.bind(null, n, r, s, t), void 0, null),
        je === null)
            throw Error(T(349));
        Zn & 30 || n0(n, t, s)
    }
    return s
}
function n0(e, t, n) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: n
    },
    t = le.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    le.updateQueue = t,
    t.stores = [e]) : (n = t.stores,
    n === null ? t.stores = [e] : n.push(e))
}
function r0(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    i0(t) && o0(e)
}
function s0(e, t, n) {
    return n(function() {
        i0(t) && o0(e)
    })
}
function i0(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !At(e, n)
    } catch {
        return !0
    }
}
function o0(e) {
    var t = nn(e, 1);
    t !== null && Rt(t, e, 1, -1)
}
function kf(e) {
    var t = Ot();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ks,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = Ew.bind(null, le, e),
    [t.memoizedState, e]
}
function qs(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
    t = le.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    le.updateQueue = t,
    t.lastEffect = e.next = e) : (n = t.lastEffect,
    n === null ? t.lastEffect = e.next = e : (r = n.next,
    n.next = e,
    e.next = r,
    t.lastEffect = e)),
    e
}
function a0() {
    return bt().memoizedState
}
function Xi(e, t, n, r) {
    var s = Ot();
    le.flags |= e,
    s.memoizedState = qs(1 | t, n, void 0, r === void 0 ? null : r)
}
function Yo(e, t, n, r) {
    var s = bt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Se !== null) {
        var o = Se.memoizedState;
        if (i = o.destroy,
        r !== null && dc(r, o.deps)) {
            s.memoizedState = qs(t, n, i, r);
            return
        }
    }
    le.flags |= e,
    s.memoizedState = qs(1 | t, n, i, r)
}
function bf(e, t) {
    return Xi(8390656, 8, e, t)
}
function pc(e, t) {
    return Yo(2048, 8, e, t)
}
function l0(e, t) {
    return Yo(4, 2, e, t)
}
function u0(e, t) {
    return Yo(4, 4, e, t)
}
function c0(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function d0(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    Yo(4, 4, c0.bind(null, t, e), n)
}
function mc() {}
function f0(e, t) {
    var n = bt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && dc(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function h0(e, t) {
    var n = bt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && dc(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function p0(e, t, n) {
    return Zn & 21 ? (At(n, t) || (n = vm(),
    le.lanes |= n,
    er |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    Ge = !0),
    e.memoizedState = n)
}
function Cw(e, t) {
    var n = Q;
    Q = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = $a.transition;
    $a.transition = {};
    try {
        e(!1),
        t()
    } finally {
        Q = n,
        $a.transition = r
    }
}
function m0() {
    return bt().memoizedState
}
function Nw(e, t, n) {
    var r = Cn(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    g0(e))
        y0(t, n);
    else if (n = Qm(e, t, n, r),
    n !== null) {
        var s = Ue();
        Rt(n, e, r, s),
        x0(n, t, r)
    }
}
function Ew(e, t, n) {
    var r = Cn(e)
      , s = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (g0(e))
        y0(t, s);
    else {
        var i = e.alternate;
        if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer,
        i !== null))
            try {
                var o = t.lastRenderedState
                  , a = i(o, n);
                if (s.hasEagerState = !0,
                s.eagerState = a,
                At(a, o)) {
                    var l = t.interleaved;
                    l === null ? (s.next = s,
                    oc(t)) : (s.next = l.next,
                    l.next = s),
                    t.interleaved = s;
                    return
                }
            } catch {} finally {}
        n = Qm(e, t, s, r),
        n !== null && (s = Ue(),
        Rt(n, e, r, s),
        x0(n, t, r))
    }
}
function g0(e) {
    var t = e.alternate;
    return e === le || t !== null && t === le
}
function y0(e, t) {
    Cs = No = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function x0(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        Ku(e, n)
    }
}
var Eo = {
    readContext: kt,
    useCallback: Me,
    useContext: Me,
    useEffect: Me,
    useImperativeHandle: Me,
    useInsertionEffect: Me,
    useLayoutEffect: Me,
    useMemo: Me,
    useReducer: Me,
    useRef: Me,
    useState: Me,
    useDebugValue: Me,
    useDeferredValue: Me,
    useTransition: Me,
    useMutableSource: Me,
    useSyncExternalStore: Me,
    useId: Me,
    unstable_isNewReconciler: !1
}
  , jw = {
    readContext: kt,
    useCallback: function(e, t) {
        return Ot().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: kt,
    useEffect: bf,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        Xi(4194308, 4, c0.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return Xi(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return Xi(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = Ot();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = Ot();
        return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = Nw.bind(null, le, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = Ot();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: kf,
    useDebugValue: mc,
    useDeferredValue: function(e) {
        return Ot().memoizedState = e
    },
    useTransition: function() {
        var e = kf(!1)
          , t = e[0];
        return e = Cw.bind(null, e[1]),
        Ot().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = le
          , s = Ot();
        if (se) {
            if (n === void 0)
                throw Error(T(407));
            n = n()
        } else {
            if (n = t(),
            je === null)
                throw Error(T(349));
            Zn & 30 || n0(r, t, n)
        }
        s.memoizedState = n;
        var i = {
            value: n,
            getSnapshot: t
        };
        return s.queue = i,
        bf(s0.bind(null, r, i, e), [e]),
        r.flags |= 2048,
        qs(9, r0.bind(null, r, i, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = Ot()
          , t = je.identifierPrefix;
        if (se) {
            var n = Xt
              , r = Gt;
            n = (r & ~(1 << 32 - _t(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = Ws++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = Sw++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , Tw = {
    readContext: kt,
    useCallback: f0,
    useContext: kt,
    useEffect: pc,
    useImperativeHandle: d0,
    useInsertionEffect: l0,
    useLayoutEffect: u0,
    useMemo: h0,
    useReducer: Ha,
    useRef: a0,
    useState: function() {
        return Ha(Ks)
    },
    useDebugValue: mc,
    useDeferredValue: function(e) {
        var t = bt();
        return p0(t, Se.memoizedState, e)
    },
    useTransition: function() {
        var e = Ha(Ks)[0]
          , t = bt().memoizedState;
        return [e, t]
    },
    useMutableSource: e0,
    useSyncExternalStore: t0,
    useId: m0,
    unstable_isNewReconciler: !1
}
  , Pw = {
    readContext: kt,
    useCallback: f0,
    useContext: kt,
    useEffect: pc,
    useImperativeHandle: d0,
    useInsertionEffect: l0,
    useLayoutEffect: u0,
    useMemo: h0,
    useReducer: Wa,
    useRef: a0,
    useState: function() {
        return Wa(Ks)
    },
    useDebugValue: mc,
    useDeferredValue: function(e) {
        var t = bt();
        return Se === null ? t.memoizedState = e : p0(t, Se.memoizedState, e)
    },
    useTransition: function() {
        var e = Wa(Ks)[0]
          , t = bt().memoizedState;
        return [e, t]
    },
    useMutableSource: e0,
    useSyncExternalStore: t0,
    useId: m0,
    unstable_isNewReconciler: !1
};
function jt(e, t) {
    if (e && e.defaultProps) {
        t = ue({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function Hl(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : ue({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var Go = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? sr(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ue()
          , s = Cn(e)
          , i = Qt(r, s);
        i.payload = t,
        n != null && (i.callback = n),
        t = bn(e, i, s),
        t !== null && (Rt(t, e, s, r),
        Yi(t, e, s))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ue()
          , s = Cn(e)
          , i = Qt(r, s);
        i.tag = 1,
        i.payload = t,
        n != null && (i.callback = n),
        t = bn(e, i, s),
        t !== null && (Rt(t, e, s, r),
        Yi(t, e, s))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Ue()
          , r = Cn(e)
          , s = Qt(n, r);
        s.tag = 2,
        t != null && (s.callback = t),
        t = bn(e, s, r),
        t !== null && (Rt(t, e, r, n),
        Yi(t, e, r))
    }
};
function Sf(e, t, n, r, s, i, o) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !Fs(n, r) || !Fs(s, i) : !0
}
function v0(e, t, n) {
    var r = !1
      , s = Tn
      , i = t.contextType;
    return typeof i == "object" && i !== null ? i = kt(i) : (s = Qe(t) ? Qn : Be.current,
    r = t.contextTypes,
    i = (r = r != null) ? Lr(e, s) : Tn),
    t = new t(n,i),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = Go,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = s,
    e.__reactInternalMemoizedMaskedChildContext = i),
    t
}
function Cf(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Go.enqueueReplaceState(t, t.state, null)
}
function Wl(e, t, n, r) {
    var s = e.stateNode;
    s.props = n,
    s.state = e.memoizedState,
    s.refs = {},
    ac(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? s.context = kt(i) : (i = Qe(t) ? Qn : Be.current,
    s.context = Lr(e, i)),
    s.state = e.memoizedState,
    i = t.getDerivedStateFromProps,
    typeof i == "function" && (Hl(e, t, i, n),
    s.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state,
    typeof s.componentWillMount == "function" && s.componentWillMount(),
    typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(),
    t !== s.state && Go.enqueueReplaceState(s, s.state, null),
    So(e, n, s, r),
    s.state = e.memoizedState),
    typeof s.componentDidMount == "function" && (e.flags |= 4194308)
}
function Fr(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += rv(r),
            r = r.return;
        while (r);
        var s = n
    } catch (i) {
        s = `
Error generating stack: ` + i.message + `
` + i.stack
    }
    return {
        value: e,
        source: t,
        stack: s,
        digest: null
    }
}
function Ka(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function Kl(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var _w = typeof WeakMap == "function" ? WeakMap : Map;
function w0(e, t, n) {
    n = Qt(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        To || (To = !0,
        nu = r),
        Kl(e, t)
    }
    ,
    n
}
function k0(e, t, n) {
    n = Qt(-1, n),
    n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var s = t.value;
        n.payload = function() {
            return r(s)
        }
        ,
        n.callback = function() {
            Kl(e, t)
        }
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
        Kl(e, t),
        typeof r != "function" && (Sn === null ? Sn = new Set([this]) : Sn.add(this));
        var o = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: o !== null ? o : ""
        })
    }
    ),
    n
}
function Nf(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new _w;
        var s = new Set;
        r.set(t, s)
    } else
        s = r.get(t),
        s === void 0 && (s = new Set,
        r.set(t, s));
    s.has(n) || (s.add(n),
    e = Hw.bind(null, e, t, n),
    t.then(e, e))
}
function Ef(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function jf(e, t, n, r, s) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = s,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Qt(-1, 1),
    t.tag = 2,
    bn(n, t, 1))),
    n.lanes |= 1),
    e)
}
var Rw = on.ReactCurrentOwner
  , Ge = !1;
function ze(e, t, n, r) {
    t.child = e === null ? Xm(t, null, n, r) : Vr(t, e.child, n, r)
}
function Tf(e, t, n, r, s) {
    n = n.render;
    var i = t.ref;
    return Ar(t, s),
    r = fc(e, t, n, r, i, s),
    n = hc(),
    e !== null && !Ge ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~s,
    rn(e, t, s)) : (se && n && ec(t),
    t.flags |= 1,
    ze(e, t, r, s),
    t.child)
}
function Pf(e, t, n, r, s) {
    if (e === null) {
        var i = n.type;
        return typeof i == "function" && !Sc(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = i,
        b0(e, t, i, r, s)) : (e = eo(n.type, null, r, t, t.mode, s),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (i = e.child,
    !(e.lanes & s)) {
        var o = i.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : Fs,
        n(o, r) && e.ref === t.ref)
            return rn(e, t, s)
    }
    return t.flags |= 1,
    e = Nn(i, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function b0(e, t, n, r, s) {
    if (e !== null) {
        var i = e.memoizedProps;
        if (Fs(i, r) && e.ref === t.ref)
            if (Ge = !1,
            t.pendingProps = r = i,
            (e.lanes & s) !== 0)
                e.flags & 131072 && (Ge = !0);
            else
                return t.lanes = e.lanes,
                rn(e, t, s)
    }
    return ql(e, t, n, r, s)
}
function S0(e, t, n) {
    var r = t.pendingProps
      , s = r.children
      , i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            Z(br, rt),
            rt |= n;
        else {
            if (!(n & 1073741824))
                return e = i !== null ? i.baseLanes | n : n,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                Z(br, rt),
                rt |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = i !== null ? i.baseLanes : n,
            Z(br, rt),
            rt |= r
        }
    else
        i !== null ? (r = i.baseLanes | n,
        t.memoizedState = null) : r = n,
        Z(br, rt),
        rt |= r;
    return ze(e, t, s, n),
    t.child
}
function C0(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function ql(e, t, n, r, s) {
    var i = Qe(n) ? Qn : Be.current;
    return i = Lr(t, i),
    Ar(t, s),
    n = fc(e, t, n, r, i, s),
    r = hc(),
    e !== null && !Ge ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~s,
    rn(e, t, s)) : (se && r && ec(t),
    t.flags |= 1,
    ze(e, t, n, s),
    t.child)
}
function _f(e, t, n, r, s) {
    if (Qe(n)) {
        var i = !0;
        xo(t)
    } else
        i = !1;
    if (Ar(t, s),
    t.stateNode === null)
        Qi(e, t),
        v0(t, n, r),
        Wl(t, n, r, s),
        r = !0;
    else if (e === null) {
        var o = t.stateNode
          , a = t.memoizedProps;
        o.props = a;
        var l = o.context
          , u = n.contextType;
        typeof u == "object" && u !== null ? u = kt(u) : (u = Qe(n) ? Qn : Be.current,
        u = Lr(t, u));
        var f = n.getDerivedStateFromProps
          , d = typeof f == "function" || typeof o.getSnapshotBeforeUpdate == "function";
        d || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== r || l !== u) && Cf(t, o, r, u),
        fn = !1;
        var h = t.memoizedState;
        o.state = h,
        So(t, r, o, s),
        l = t.memoizedState,
        a !== r || h !== l || Xe.current || fn ? (typeof f == "function" && (Hl(t, n, f, r),
        l = t.memoizedState),
        (a = fn || Sf(t, n, a, r, h, l, u)) ? (d || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(),
        typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()),
        typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = r,
        t.memoizedState = l),
        o.props = r,
        o.state = l,
        o.context = u,
        r = a) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
        r = !1)
    } else {
        o = t.stateNode,
        Jm(e, t),
        a = t.memoizedProps,
        u = t.type === t.elementType ? a : jt(t.type, a),
        o.props = u,
        d = t.pendingProps,
        h = o.context,
        l = n.contextType,
        typeof l == "object" && l !== null ? l = kt(l) : (l = Qe(n) ? Qn : Be.current,
        l = Lr(t, l));
        var y = n.getDerivedStateFromProps;
        (f = typeof y == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== d || h !== l) && Cf(t, o, r, l),
        fn = !1,
        h = t.memoizedState,
        o.state = h,
        So(t, r, o, s);
        var x = t.memoizedState;
        a !== d || h !== x || Xe.current || fn ? (typeof y == "function" && (Hl(t, n, y, r),
        x = t.memoizedState),
        (u = fn || Sf(t, n, u, r, h, x, l) || !1) ? (f || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, x, l),
        typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, x, l)),
        typeof o.componentDidUpdate == "function" && (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = x),
        o.props = r,
        o.state = x,
        o.context = l,
        r = u) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return Yl(e, t, n, r, i, s)
}
function Yl(e, t, n, r, s, i) {
    C0(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o)
        return s && mf(t, n, !1),
        rn(e, t, i);
    r = t.stateNode,
    Rw.current = t;
    var a = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && o ? (t.child = Vr(t, e.child, null, i),
    t.child = Vr(t, null, a, i)) : ze(e, t, a, i),
    t.memoizedState = r.state,
    s && mf(t, n, !0),
    t.child
}
function N0(e) {
    var t = e.stateNode;
    t.pendingContext ? pf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && pf(e, t.context, !1),
    lc(e, t.containerInfo)
}
function Rf(e, t, n, r, s) {
    return Or(),
    nc(s),
    t.flags |= 256,
    ze(e, t, n, r),
    t.child
}
var Gl = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function Xl(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function E0(e, t, n) {
    var r = t.pendingProps, s = oe.current, i = !1, o = (t.flags & 128) !== 0, a;
    if ((a = o) || (a = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0),
    a ? (i = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1),
    Z(oe, s & 1),
    e === null)
        return Ul(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (o = r.children,
        e = r.fallback,
        i ? (r = t.mode,
        i = t.child,
        o = {
            mode: "hidden",
            children: o
        },
        !(r & 1) && i !== null ? (i.childLanes = 0,
        i.pendingProps = o) : i = Jo(o, r, 0, null),
        e = Yn(e, r, n, null),
        i.return = t,
        e.return = t,
        i.sibling = e,
        t.child = i,
        t.child.memoizedState = Xl(n),
        t.memoizedState = Gl,
        e) : gc(t, o));
    if (s = e.memoizedState,
    s !== null && (a = s.dehydrated,
    a !== null))
        return Aw(e, t, o, r, a, s, n);
    if (i) {
        i = r.fallback,
        o = t.mode,
        s = e.child,
        a = s.sibling;
        var l = {
            mode: "hidden",
            children: r.children
        };
        return !(o & 1) && t.child !== s ? (r = t.child,
        r.childLanes = 0,
        r.pendingProps = l,
        t.deletions = null) : (r = Nn(s, l),
        r.subtreeFlags = s.subtreeFlags & 14680064),
        a !== null ? i = Nn(a, i) : (i = Yn(i, o, n, null),
        i.flags |= 2),
        i.return = t,
        r.return = t,
        r.sibling = i,
        t.child = r,
        r = i,
        i = t.child,
        o = e.child.memoizedState,
        o = o === null ? Xl(n) : {
            baseLanes: o.baseLanes | n,
            cachePool: null,
            transitions: o.transitions
        },
        i.memoizedState = o,
        i.childLanes = e.childLanes & ~n,
        t.memoizedState = Gl,
        r
    }
    return i = e.child,
    e = i.sibling,
    r = Nn(i, {
        mode: "visible",
        children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
    n === null ? (t.deletions = [e],
    t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function gc(e, t) {
    return t = Jo({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function Di(e, t, n, r) {
    return r !== null && nc(r),
    Vr(t, e.child, null, n),
    e = gc(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function Aw(e, t, n, r, s, i, o) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = Ka(Error(T(422))),
        Di(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (i = r.fallback,
        s = t.mode,
        r = Jo({
            mode: "visible",
            children: r.children
        }, s, 0, null),
        i = Yn(i, s, o, null),
        i.flags |= 2,
        r.return = t,
        i.return = t,
        r.sibling = i,
        t.child = r,
        t.mode & 1 && Vr(t, e.child, null, o),
        t.child.memoizedState = Xl(o),
        t.memoizedState = Gl,
        i);
    if (!(t.mode & 1))
        return Di(e, t, o, null);
    if (s.data === "$!") {
        if (r = s.nextSibling && s.nextSibling.dataset,
        r)
            var a = r.dgst;
        return r = a,
        i = Error(T(419)),
        r = Ka(i, r, void 0),
        Di(e, t, o, r)
    }
    if (a = (o & e.childLanes) !== 0,
    Ge || a) {
        if (r = je,
        r !== null) {
            switch (o & -o) {
            case 4:
                s = 2;
                break;
            case 16:
                s = 8;
                break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                s = 32;
                break;
            case 536870912:
                s = 268435456;
                break;
            default:
                s = 0
            }
            s = s & (r.suspendedLanes | o) ? 0 : s,
            s !== 0 && s !== i.retryLane && (i.retryLane = s,
            nn(e, s),
            Rt(r, e, s, -1))
        }
        return bc(),
        r = Ka(Error(T(421))),
        Di(e, t, o, r)
    }
    return s.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = Ww.bind(null, e),
    s._reactRetry = t,
    null) : (e = i.treeContext,
    st = kn(s.nextSibling),
    it = t,
    se = !0,
    Pt = null,
    e !== null && (yt[xt++] = Gt,
    yt[xt++] = Xt,
    yt[xt++] = Jn,
    Gt = e.id,
    Xt = e.overflow,
    Jn = t),
    t = gc(t, r.children),
    t.flags |= 4096,
    t)
}
function Af(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    $l(e.return, t, n)
}
function qa(e, t, n, r, s) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: s
    } : (i.isBackwards = t,
    i.rendering = null,
    i.renderingStartTime = 0,
    i.last = r,
    i.tail = n,
    i.tailMode = s)
}
function j0(e, t, n) {
    var r = t.pendingProps
      , s = r.revealOrder
      , i = r.tail;
    if (ze(e, t, r.children, n),
    r = oe.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && Af(e, n, t);
                else if (e.tag === 19)
                    Af(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        r &= 1
    }
    if (Z(oe, r),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (s) {
        case "forwards":
            for (n = t.child,
            s = null; n !== null; )
                e = n.alternate,
                e !== null && Co(e) === null && (s = n),
                n = n.sibling;
            n = s,
            n === null ? (s = t.child,
            t.child = null) : (s = n.sibling,
            n.sibling = null),
            qa(t, !1, s, n, i);
            break;
        case "backwards":
            for (n = null,
            s = t.child,
            t.child = null; s !== null; ) {
                if (e = s.alternate,
                e !== null && Co(e) === null) {
                    t.child = s;
                    break
                }
                e = s.sibling,
                s.sibling = n,
                n = s,
                s = e
            }
            qa(t, !0, n, null, i);
            break;
        case "together":
            qa(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function Qi(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function rn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
    er |= t.lanes,
    !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(T(153));
    if (t.child !== null) {
        for (e = t.child,
        n = Nn(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = Nn(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function Dw(e, t, n) {
    switch (t.tag) {
    case 3:
        N0(t),
        Or();
        break;
    case 5:
        Zm(t);
        break;
    case 1:
        Qe(t.type) && xo(t);
        break;
    case 4:
        lc(t, t.stateNode.containerInfo);
        break;
    case 10:
        var r = t.type._context
          , s = t.memoizedProps.value;
        Z(ko, r._currentValue),
        r._currentValue = s;
        break;
    case 13:
        if (r = t.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (Z(oe, oe.current & 1),
            t.flags |= 128,
            null) : n & t.child.childLanes ? E0(e, t, n) : (Z(oe, oe.current & 1),
            e = rn(e, t, n),
            e !== null ? e.sibling : null);
        Z(oe, oe.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return j0(e, t, n);
            t.flags |= 128
        }
        if (s = t.memoizedState,
        s !== null && (s.rendering = null,
        s.tail = null,
        s.lastEffect = null),
        Z(oe, oe.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        S0(e, t, n)
    }
    return rn(e, t, n)
}
var T0, Ql, P0, _0;
T0 = function(e, t) {
    for (var n = t.child; n !== null; ) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
            n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null; ) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
        n = n.sibling
    }
}
;
Ql = function() {}
;
P0 = function(e, t, n, r) {
    var s = e.memoizedProps;
    if (s !== r) {
        e = t.stateNode,
        Hn(Ft.current);
        var i = null;
        switch (n) {
        case "input":
            s = vl(e, s),
            r = vl(e, r),
            i = [];
            break;
        case "select":
            s = ue({}, s, {
                value: void 0
            }),
            r = ue({}, r, {
                value: void 0
            }),
            i = [];
            break;
        case "textarea":
            s = bl(e, s),
            r = bl(e, r),
            i = [];
            break;
        default:
            typeof s.onClick != "function" && typeof r.onClick == "function" && (e.onclick = go)
        }
        Cl(n, r);
        var o;
        n = null;
        for (u in s)
            if (!r.hasOwnProperty(u) && s.hasOwnProperty(u) && s[u] != null)
                if (u === "style") {
                    var a = s[u];
                    for (o in a)
                        a.hasOwnProperty(o) && (n || (n = {}),
                        n[o] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (As.hasOwnProperty(u) ? i || (i = []) : (i = i || []).push(u, null));
        for (u in r) {
            var l = r[u];
            if (a = s != null ? s[u] : void 0,
            r.hasOwnProperty(u) && l !== a && (l != null || a != null))
                if (u === "style")
                    if (a) {
                        for (o in a)
                            !a.hasOwnProperty(o) || l && l.hasOwnProperty(o) || (n || (n = {}),
                            n[o] = "");
                        for (o in l)
                            l.hasOwnProperty(o) && a[o] !== l[o] && (n || (n = {}),
                            n[o] = l[o])
                    } else
                        n || (i || (i = []),
                        i.push(u, n)),
                        n = l;
                else
                    u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                    a = a ? a.__html : void 0,
                    l != null && a !== l && (i = i || []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (i = i || []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (As.hasOwnProperty(u) ? (l != null && u === "onScroll" && ee("scroll", e),
                    i || a === l || (i = [])) : (i = i || []).push(u, l))
        }
        n && (i = i || []).push("style", n);
        var u = i;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
_0 = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function ls(e, t) {
    if (!se)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null; )
                t.alternate !== null && (n = t),
                t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null; )
                n.alternate !== null && (r = n),
                n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function Le(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , n = 0
      , r = 0;
    if (t)
        for (var s = e.child; s !== null; )
            n |= s.lanes | s.childLanes,
            r |= s.subtreeFlags & 14680064,
            r |= s.flags & 14680064,
            s.return = e,
            s = s.sibling;
    else
        for (s = e.child; s !== null; )
            n |= s.lanes | s.childLanes,
            r |= s.subtreeFlags,
            r |= s.flags,
            s.return = e,
            s = s.sibling;
    return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function Mw(e, t, n) {
    var r = t.pendingProps;
    switch (tc(t),
    t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return Le(t),
        null;
    case 1:
        return Qe(t.type) && yo(),
        Le(t),
        null;
    case 3:
        return r = t.stateNode,
        Ir(),
        te(Xe),
        te(Be),
        cc(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (Ri(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        Pt !== null && (iu(Pt),
        Pt = null))),
        Ql(e, t),
        Le(t),
        null;
    case 5:
        uc(t);
        var s = Hn(Hs.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            P0(e, t, n, r, s),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(T(166));
                return Le(t),
                null
            }
            if (e = Hn(Ft.current),
            Ri(t)) {
                r = t.stateNode,
                n = t.type;
                var i = t.memoizedProps;
                switch (r[Vt] = t,
                r[Us] = i,
                e = (t.mode & 1) !== 0,
                n) {
                case "dialog":
                    ee("cancel", r),
                    ee("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    ee("load", r);
                    break;
                case "video":
                case "audio":
                    for (s = 0; s < ms.length; s++)
                        ee(ms[s], r);
                    break;
                case "source":
                    ee("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    ee("error", r),
                    ee("load", r);
                    break;
                case "details":
                    ee("toggle", r);
                    break;
                case "input":
                    Bd(r, i),
                    ee("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!i.multiple
                    },
                    ee("invalid", r);
                    break;
                case "textarea":
                    Ud(r, i),
                    ee("invalid", r)
                }
                Cl(n, i),
                s = null;
                for (var o in i)
                    if (i.hasOwnProperty(o)) {
                        var a = i[o];
                        o === "children" ? typeof a == "string" ? r.textContent !== a && (i.suppressHydrationWarning !== !0 && _i(r.textContent, a, e),
                        s = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (i.suppressHydrationWarning !== !0 && _i(r.textContent, a, e),
                        s = ["children", "" + a]) : As.hasOwnProperty(o) && a != null && o === "onScroll" && ee("scroll", r)
                    }
                switch (n) {
                case "input":
                    bi(r),
                    zd(r, i, !0);
                    break;
                case "textarea":
                    bi(r),
                    $d(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof i.onClick == "function" && (r.onclick = go)
                }
                r = s,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                o = s.nodeType === 9 ? s : s.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = sm(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, {
                    is: r.is
                }) : (e = o.createElement(n),
                n === "select" && (o = e,
                r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n),
                e[Vt] = t,
                e[Us] = r,
                T0(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (o = Nl(n, r),
                    n) {
                    case "dialog":
                        ee("cancel", e),
                        ee("close", e),
                        s = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        ee("load", e),
                        s = r;
                        break;
                    case "video":
                    case "audio":
                        for (s = 0; s < ms.length; s++)
                            ee(ms[s], e);
                        s = r;
                        break;
                    case "source":
                        ee("error", e),
                        s = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        ee("error", e),
                        ee("load", e),
                        s = r;
                        break;
                    case "details":
                        ee("toggle", e),
                        s = r;
                        break;
                    case "input":
                        Bd(e, r),
                        s = vl(e, r),
                        ee("invalid", e);
                        break;
                    case "option":
                        s = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        s = ue({}, r, {
                            value: void 0
                        }),
                        ee("invalid", e);
                        break;
                    case "textarea":
                        Ud(e, r),
                        s = bl(e, r),
                        ee("invalid", e);
                        break;
                    default:
                        s = r
                    }
                    Cl(n, s),
                    a = s;
                    for (i in a)
                        if (a.hasOwnProperty(i)) {
                            var l = a[i];
                            i === "style" ? am(e, l) : i === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                            l != null && im(e, l)) : i === "children" ? typeof l == "string" ? (n !== "textarea" || l !== "") && Ds(e, l) : typeof l == "number" && Ds(e, "" + l) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (As.hasOwnProperty(i) ? l != null && i === "onScroll" && ee("scroll", e) : l != null && Bu(e, i, l, o))
                        }
                    switch (n) {
                    case "input":
                        bi(e),
                        zd(e, r, !1);
                        break;
                    case "textarea":
                        bi(e),
                        $d(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + jn(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        i = r.value,
                        i != null ? Tr(e, !!r.multiple, i, !1) : r.defaultValue != null && Tr(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof s.onClick == "function" && (e.onclick = go)
                    }
                    switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break e;
                    case "img":
                        r = !0;
                        break e;
                    default:
                        r = !1
                    }
                }
                r && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return Le(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            _0(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(T(166));
            if (n = Hn(Hs.current),
            Hn(Ft.current),
            Ri(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[Vt] = t,
                (i = r.nodeValue !== n) && (e = it,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        _i(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && _i(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                i && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[Vt] = t,
                t.stateNode = r
        }
        return Le(t),
        null;
    case 13:
        if (te(oe),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (se && st !== null && t.mode & 1 && !(t.flags & 128))
                Ym(),
                Or(),
                t.flags |= 98560,
                i = !1;
            else if (i = Ri(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!i)
                        throw Error(T(318));
                    if (i = t.memoizedState,
                    i = i !== null ? i.dehydrated : null,
                    !i)
                        throw Error(T(317));
                    i[Vt] = t
                } else
                    Or(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                Le(t),
                i = !1
            } else
                Pt !== null && (iu(Pt),
                Pt = null),
                i = !0;
            if (!i)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || oe.current & 1 ? Ce === 0 && (Ce = 3) : bc())),
        t.updateQueue !== null && (t.flags |= 4),
        Le(t),
        null);
    case 4:
        return Ir(),
        Ql(e, t),
        e === null && Bs(t.stateNode.containerInfo),
        Le(t),
        null;
    case 10:
        return ic(t.type._context),
        Le(t),
        null;
    case 17:
        return Qe(t.type) && yo(),
        Le(t),
        null;
    case 19:
        if (te(oe),
        i = t.memoizedState,
        i === null)
            return Le(t),
            null;
        if (r = (t.flags & 128) !== 0,
        o = i.rendering,
        o === null)
            if (r)
                ls(i, !1);
            else {
                if (Ce !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (o = Co(e),
                        o !== null) {
                            for (t.flags |= 128,
                            ls(i, !1),
                            r = o.updateQueue,
                            r !== null && (t.updateQueue = r,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child; n !== null; )
                                i = n,
                                e = r,
                                i.flags &= 14680066,
                                o = i.alternate,
                                o === null ? (i.childLanes = 0,
                                i.lanes = e,
                                i.child = null,
                                i.subtreeFlags = 0,
                                i.memoizedProps = null,
                                i.memoizedState = null,
                                i.updateQueue = null,
                                i.dependencies = null,
                                i.stateNode = null) : (i.childLanes = o.childLanes,
                                i.lanes = o.lanes,
                                i.child = o.child,
                                i.subtreeFlags = 0,
                                i.deletions = null,
                                i.memoizedProps = o.memoizedProps,
                                i.memoizedState = o.memoizedState,
                                i.updateQueue = o.updateQueue,
                                i.type = o.type,
                                e = o.dependencies,
                                i.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                n = n.sibling;
                            return Z(oe, oe.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                i.tail !== null && ge() > Br && (t.flags |= 128,
                r = !0,
                ls(i, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = Co(o),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    ls(i, !0),
                    i.tail === null && i.tailMode === "hidden" && !o.alternate && !se)
                        return Le(t),
                        null
                } else
                    2 * ge() - i.renderingStartTime > Br && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    ls(i, !1),
                    t.lanes = 4194304);
            i.isBackwards ? (o.sibling = t.child,
            t.child = o) : (n = i.last,
            n !== null ? n.sibling = o : t.child = o,
            i.last = o)
        }
        return i.tail !== null ? (t = i.tail,
        i.rendering = t,
        i.tail = t.sibling,
        i.renderingStartTime = ge(),
        t.sibling = null,
        n = oe.current,
        Z(oe, r ? n & 1 | 2 : n & 1),
        t) : (Le(t),
        null);
    case 22:
    case 23:
        return kc(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? rt & 1073741824 && (Le(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : Le(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(T(156, t.tag))
}
function Lw(e, t) {
    switch (tc(t),
    t.tag) {
    case 1:
        return Qe(t.type) && yo(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return Ir(),
        te(Xe),
        te(Be),
        cc(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return uc(t),
        null;
    case 13:
        if (te(oe),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(T(340));
            Or()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return te(oe),
        null;
    case 4:
        return Ir(),
        null;
    case 10:
        return ic(t.type._context),
        null;
    case 22:
    case 23:
        return kc(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var Mi = !1
  , Ve = !1
  , Ow = typeof WeakSet == "function" ? WeakSet : Set
  , A = null;
function kr(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                de(e, t, r)
            }
        else
            n.current = null
}
function Jl(e, t, n) {
    try {
        n()
    } catch (r) {
        de(e, t, r)
    }
}
var Df = !1;
function Vw(e, t) {
    if (Ll = ho,
    e = Lm(),
    Zu(e)) {
        if ("selectionStart"in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var s = r.anchorOffset
                      , i = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                        i.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var o = 0
                      , a = -1
                      , l = -1
                      , u = 0
                      , f = 0
                      , d = e
                      , h = null;
                    t: for (; ; ) {
                        for (var y; d !== n || s !== 0 && d.nodeType !== 3 || (a = o + s),
                        d !== i || r !== 0 && d.nodeType !== 3 || (l = o + r),
                        d.nodeType === 3 && (o += d.nodeValue.length),
                        (y = d.firstChild) !== null; )
                            h = d,
                            d = y;
                        for (; ; ) {
                            if (d === e)
                                break t;
                            if (h === n && ++u === s && (a = o),
                            h === i && ++f === r && (l = o),
                            (y = d.nextSibling) !== null)
                                break;
                            d = h,
                            h = d.parentNode
                        }
                        d = y
                    }
                    n = a === -1 || l === -1 ? null : {
                        start: a,
                        end: l
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (Ol = {
        focusedElem: e,
        selectionRange: n
    },
    ho = !1,
    A = t; A !== null; )
        if (t = A,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            A = e;
        else
            for (; A !== null; ) {
                t = A;
                try {
                    var x = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (x !== null) {
                                var g = x.memoizedProps
                                  , k = x.memoizedState
                                  , p = t.stateNode
                                  , m = p.getSnapshotBeforeUpdate(t.elementType === t.type ? g : jt(t.type, g), k);
                                p.__reactInternalSnapshotBeforeUpdate = m
                            }
                            break;
                        case 3:
                            var v = t.stateNode.containerInfo;
                            v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(T(163))
                        }
                } catch (w) {
                    de(t, t.return, w)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    A = e;
                    break
                }
                A = t.return
            }
    return x = Df,
    Df = !1,
    x
}
function Ns(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var s = r = r.next;
        do {
            if ((s.tag & e) === e) {
                var i = s.destroy;
                s.destroy = void 0,
                i !== void 0 && Jl(t, n, i)
            }
            s = s.next
        } while (s !== r)
    }
}
function Xo(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function Zl(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
        case 5:
            e = n;
            break;
        default:
            e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function R0(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    R0(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[Vt],
    delete t[Us],
    delete t[Fl],
    delete t[vw],
    delete t[ww])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function A0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function Mf(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || A0(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function eu(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = go));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (eu(e, t, n),
        e = e.sibling; e !== null; )
            eu(e, t, n),
            e = e.sibling
}
function tu(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (tu(e, t, n),
        e = e.sibling; e !== null; )
            tu(e, t, n),
            e = e.sibling
}
var Pe = null
  , Tt = !1;
function un(e, t, n) {
    for (n = n.child; n !== null; )
        D0(e, t, n),
        n = n.sibling
}
function D0(e, t, n) {
    if (It && typeof It.onCommitFiberUnmount == "function")
        try {
            It.onCommitFiberUnmount(Uo, n)
        } catch {}
    switch (n.tag) {
    case 5:
        Ve || kr(n, t);
    case 6:
        var r = Pe
          , s = Tt;
        Pe = null,
        un(e, t, n),
        Pe = r,
        Tt = s,
        Pe !== null && (Tt ? (e = Pe,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pe.removeChild(n.stateNode));
        break;
    case 18:
        Pe !== null && (Tt ? (e = Pe,
        n = n.stateNode,
        e.nodeType === 8 ? Ba(e.parentNode, n) : e.nodeType === 1 && Ba(e, n),
        Vs(e)) : Ba(Pe, n.stateNode));
        break;
    case 4:
        r = Pe,
        s = Tt,
        Pe = n.stateNode.containerInfo,
        Tt = !0,
        un(e, t, n),
        Pe = r,
        Tt = s;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Ve && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            s = r = r.next;
            do {
                var i = s
                  , o = i.destroy;
                i = i.tag,
                o !== void 0 && (i & 2 || i & 4) && Jl(n, t, o),
                s = s.next
            } while (s !== r)
        }
        un(e, t, n);
        break;
    case 1:
        if (!Ve && (kr(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (a) {
                de(n, t, a)
            }
        un(e, t, n);
        break;
    case 21:
        un(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (Ve = (r = Ve) || n.memoizedState !== null,
        un(e, t, n),
        Ve = r) : un(e, t, n);
        break;
    default:
        un(e, t, n)
    }
}
function Lf(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new Ow),
        t.forEach(function(r) {
            var s = Kw.bind(null, e, r);
            n.has(r) || (n.add(r),
            r.then(s, s))
        })
    }
}
function Nt(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var s = n[r];
            try {
                var i = e
                  , o = t
                  , a = o;
                e: for (; a !== null; ) {
                    switch (a.tag) {
                    case 5:
                        Pe = a.stateNode,
                        Tt = !1;
                        break e;
                    case 3:
                        Pe = a.stateNode.containerInfo,
                        Tt = !0;
                        break e;
                    case 4:
                        Pe = a.stateNode.containerInfo,
                        Tt = !0;
                        break e
                    }
                    a = a.return
                }
                if (Pe === null)
                    throw Error(T(160));
                D0(i, o, s),
                Pe = null,
                Tt = !1;
                var l = s.alternate;
                l !== null && (l.return = null),
                s.return = null
            } catch (u) {
                de(s, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            M0(t, e),
            t = t.sibling
}
function M0(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (Nt(t, e),
        Mt(e),
        r & 4) {
            try {
                Ns(3, e, e.return),
                Xo(3, e)
            } catch (g) {
                de(e, e.return, g)
            }
            try {
                Ns(5, e, e.return)
            } catch (g) {
                de(e, e.return, g)
            }
        }
        break;
    case 1:
        Nt(t, e),
        Mt(e),
        r & 512 && n !== null && kr(n, n.return);
        break;
    case 5:
        if (Nt(t, e),
        Mt(e),
        r & 512 && n !== null && kr(n, n.return),
        e.flags & 32) {
            var s = e.stateNode;
            try {
                Ds(s, "")
            } catch (g) {
                de(e, e.return, g)
            }
        }
        if (r & 4 && (s = e.stateNode,
        s != null)) {
            var i = e.memoizedProps
              , o = n !== null ? n.memoizedProps : i
              , a = e.type
              , l = e.updateQueue;
            if (e.updateQueue = null,
            l !== null)
                try {
                    a === "input" && i.type === "radio" && i.name != null && nm(s, i),
                    Nl(a, o);
                    var u = Nl(a, i);
                    for (o = 0; o < l.length; o += 2) {
                        var f = l[o]
                          , d = l[o + 1];
                        f === "style" ? am(s, d) : f === "dangerouslySetInnerHTML" ? im(s, d) : f === "children" ? Ds(s, d) : Bu(s, f, d, u)
                    }
                    switch (a) {
                    case "input":
                        wl(s, i);
                        break;
                    case "textarea":
                        rm(s, i);
                        break;
                    case "select":
                        var h = s._wrapperState.wasMultiple;
                        s._wrapperState.wasMultiple = !!i.multiple;
                        var y = i.value;
                        y != null ? Tr(s, !!i.multiple, y, !1) : h !== !!i.multiple && (i.defaultValue != null ? Tr(s, !!i.multiple, i.defaultValue, !0) : Tr(s, !!i.multiple, i.multiple ? [] : "", !1))
                    }
                    s[Us] = i
                } catch (g) {
                    de(e, e.return, g)
                }
        }
        break;
    case 6:
        if (Nt(t, e),
        Mt(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(T(162));
            s = e.stateNode,
            i = e.memoizedProps;
            try {
                s.nodeValue = i
            } catch (g) {
                de(e, e.return, g)
            }
        }
        break;
    case 3:
        if (Nt(t, e),
        Mt(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                Vs(t.containerInfo)
            } catch (g) {
                de(e, e.return, g)
            }
        break;
    case 4:
        Nt(t, e),
        Mt(e);
        break;
    case 13:
        Nt(t, e),
        Mt(e),
        s = e.child,
        s.flags & 8192 && (i = s.memoizedState !== null,
        s.stateNode.isHidden = i,
        !i || s.alternate !== null && s.alternate.memoizedState !== null || (vc = ge())),
        r & 4 && Lf(e);
        break;
    case 22:
        if (f = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Ve = (u = Ve) || f,
        Nt(t, e),
        Ve = u) : Nt(t, e),
        Mt(e),
        r & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !f && e.mode & 1)
                for (A = e,
                f = e.child; f !== null; ) {
                    for (d = A = f; A !== null; ) {
                        switch (h = A,
                        y = h.child,
                        h.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            Ns(4, h, h.return);
                            break;
                        case 1:
                            kr(h, h.return);
                            var x = h.stateNode;
                            if (typeof x.componentWillUnmount == "function") {
                                r = h,
                                n = h.return;
                                try {
                                    t = r,
                                    x.props = t.memoizedProps,
                                    x.state = t.memoizedState,
                                    x.componentWillUnmount()
                                } catch (g) {
                                    de(r, n, g)
                                }
                            }
                            break;
                        case 5:
                            kr(h, h.return);
                            break;
                        case 22:
                            if (h.memoizedState !== null) {
                                Vf(d);
                                continue
                            }
                        }
                        y !== null ? (y.return = h,
                        A = y) : Vf(d)
                    }
                    f = f.sibling
                }
            e: for (f = null,
            d = e; ; ) {
                if (d.tag === 5) {
                    if (f === null) {
                        f = d;
                        try {
                            s = d.stateNode,
                            u ? (i = s.style,
                            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (a = d.stateNode,
                            l = d.memoizedProps.style,
                            o = l != null && l.hasOwnProperty("display") ? l.display : null,
                            a.style.display = om("display", o))
                        } catch (g) {
                            de(e, e.return, g)
                        }
                    }
                } else if (d.tag === 6) {
                    if (f === null)
                        try {
                            d.stateNode.nodeValue = u ? "" : d.memoizedProps
                        } catch (g) {
                            de(e, e.return, g)
                        }
                } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
                    d.child.return = d,
                    d = d.child;
                    continue
                }
                if (d === e)
                    break e;
                for (; d.sibling === null; ) {
                    if (d.return === null || d.return === e)
                        break e;
                    f === d && (f = null),
                    d = d.return
                }
                f === d && (f = null),
                d.sibling.return = d.return,
                d = d.sibling
            }
        }
        break;
    case 19:
        Nt(t, e),
        Mt(e),
        r & 4 && Lf(e);
        break;
    case 21:
        break;
    default:
        Nt(t, e),
        Mt(e)
    }
}
function Mt(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (A0(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(T(160))
            }
            switch (r.tag) {
            case 5:
                var s = r.stateNode;
                r.flags & 32 && (Ds(s, ""),
                r.flags &= -33);
                var i = Mf(e);
                tu(e, i, s);
                break;
            case 3:
            case 4:
                var o = r.stateNode.containerInfo
                  , a = Mf(e);
                eu(e, a, o);
                break;
            default:
                throw Error(T(161))
            }
        } catch (l) {
            de(e, e.return, l)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function Iw(e, t, n) {
    A = e,
    L0(e)
}
function L0(e, t, n) {
    for (var r = (e.mode & 1) !== 0; A !== null; ) {
        var s = A
          , i = s.child;
        if (s.tag === 22 && r) {
            var o = s.memoizedState !== null || Mi;
            if (!o) {
                var a = s.alternate
                  , l = a !== null && a.memoizedState !== null || Ve;
                a = Mi;
                var u = Ve;
                if (Mi = o,
                (Ve = l) && !u)
                    for (A = s; A !== null; )
                        o = A,
                        l = o.child,
                        o.tag === 22 && o.memoizedState !== null ? If(s) : l !== null ? (l.return = o,
                        A = l) : If(s);
                for (; i !== null; )
                    A = i,
                    L0(i),
                    i = i.sibling;
                A = s,
                Mi = a,
                Ve = u
            }
            Of(e)
        } else
            s.subtreeFlags & 8772 && i !== null ? (i.return = s,
            A = i) : Of(e)
    }
}
function Of(e) {
    for (; A !== null; ) {
        var t = A;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ve || Xo(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Ve)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var s = t.elementType === t.type ? n.memoizedProps : jt(t.type, n.memoizedProps);
                                r.componentDidUpdate(s, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var i = t.updateQueue;
                        i !== null && wf(t, i, r);
                        break;
                    case 3:
                        var o = t.updateQueue;
                        if (o !== null) {
                            if (n = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                                }
                            wf(t, o, n)
                        }
                        break;
                    case 5:
                        var a = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = a;
                            var l = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                l.autoFocus && n.focus();
                                break;
                            case "img":
                                l.src && (n.src = l.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var f = u.memoizedState;
                                if (f !== null) {
                                    var d = f.dehydrated;
                                    d !== null && Vs(d)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(T(163))
                    }
                Ve || t.flags & 512 && Zl(t)
            } catch (h) {
                de(t, t.return, h)
            }
        }
        if (t === e) {
            A = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            A = n;
            break
        }
        A = t.return
    }
}
function Vf(e) {
    for (; A !== null; ) {
        var t = A;
        if (t === e) {
            A = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            A = n;
            break
        }
        A = t.return
    }
}
function If(e) {
    for (; A !== null; ) {
        var t = A;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    Xo(4, t)
                } catch (l) {
                    de(t, n, l)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var s = t.return;
                    try {
                        r.componentDidMount()
                    } catch (l) {
                        de(t, s, l)
                    }
                }
                var i = t.return;
                try {
                    Zl(t)
                } catch (l) {
                    de(t, i, l)
                }
                break;
            case 5:
                var o = t.return;
                try {
                    Zl(t)
                } catch (l) {
                    de(t, o, l)
                }
            }
        } catch (l) {
            de(t, t.return, l)
        }
        if (t === e) {
            A = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return,
            A = a;
            break
        }
        A = t.return
    }
}
var Fw = Math.ceil
  , jo = on.ReactCurrentDispatcher
  , yc = on.ReactCurrentOwner
  , wt = on.ReactCurrentBatchConfig
  , Y = 0
  , je = null
  , we = null
  , Re = 0
  , rt = 0
  , br = An(0)
  , Ce = 0
  , Ys = null
  , er = 0
  , Qo = 0
  , xc = 0
  , Es = null
  , Ye = null
  , vc = 0
  , Br = 1 / 0
  , qt = null
  , To = !1
  , nu = null
  , Sn = null
  , Li = !1
  , gn = null
  , Po = 0
  , js = 0
  , ru = null
  , Ji = -1
  , Zi = 0;
function Ue() {
    return Y & 6 ? ge() : Ji !== -1 ? Ji : Ji = ge()
}
function Cn(e) {
    return e.mode & 1 ? Y & 2 && Re !== 0 ? Re & -Re : bw.transition !== null ? (Zi === 0 && (Zi = vm()),
    Zi) : (e = Q,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : Em(e.type)),
    e) : 1
}
function Rt(e, t, n, r) {
    if (50 < js)
        throw js = 0,
        ru = null,
        Error(T(185));
    ri(e, n, r),
    (!(Y & 2) || e !== je) && (e === je && (!(Y & 2) && (Qo |= n),
    Ce === 4 && pn(e, Re)),
    Je(e, r),
    n === 1 && Y === 0 && !(t.mode & 1) && (Br = ge() + 500,
    qo && Dn()))
}
function Je(e, t) {
    var n = e.callbackNode;
    bv(e, t);
    var r = fo(e, e === je ? Re : 0);
    if (r === 0)
        n !== null && Kd(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && Kd(n),
        t === 1)
            e.tag === 0 ? kw(Ff.bind(null, e)) : Wm(Ff.bind(null, e)),
            yw(function() {
                !(Y & 6) && Dn()
            }),
            n = null;
        else {
            switch (wm(r)) {
            case 1:
                n = Wu;
                break;
            case 4:
                n = ym;
                break;
            case 16:
                n = co;
                break;
            case 536870912:
                n = xm;
                break;
            default:
                n = co
            }
            n = $0(n, O0.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function O0(e, t) {
    if (Ji = -1,
    Zi = 0,
    Y & 6)
        throw Error(T(327));
    var n = e.callbackNode;
    if (Dr() && e.callbackNode !== n)
        return null;
    var r = fo(e, e === je ? Re : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = _o(e, r);
    else {
        t = r;
        var s = Y;
        Y |= 2;
        var i = I0();
        (je !== e || Re !== t) && (qt = null,
        Br = ge() + 500,
        qn(e, t));
        do
            try {
                Uw();
                break
            } catch (a) {
                V0(e, a)
            }
        while (!0);
        sc(),
        jo.current = i,
        Y = s,
        we !== null ? t = 0 : (je = null,
        Re = 0,
        t = Ce)
    }
    if (t !== 0) {
        if (t === 2 && (s = _l(e),
        s !== 0 && (r = s,
        t = su(e, s))),
        t === 1)
            throw n = Ys,
            qn(e, 0),
            pn(e, r),
            Je(e, ge()),
            n;
        if (t === 6)
            pn(e, r);
        else {
            if (s = e.current.alternate,
            !(r & 30) && !Bw(s) && (t = _o(e, r),
            t === 2 && (i = _l(e),
            i !== 0 && (r = i,
            t = su(e, i))),
            t === 1))
                throw n = Ys,
                qn(e, 0),
                pn(e, r),
                Je(e, ge()),
                n;
            switch (e.finishedWork = s,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(T(345));
            case 2:
                Fn(e, Ye, qt);
                break;
            case 3:
                if (pn(e, r),
                (r & 130023424) === r && (t = vc + 500 - ge(),
                10 < t)) {
                    if (fo(e, 0) !== 0)
                        break;
                    if (s = e.suspendedLanes,
                    (s & r) !== r) {
                        Ue(),
                        e.pingedLanes |= e.suspendedLanes & s;
                        break
                    }
                    e.timeoutHandle = Il(Fn.bind(null, e, Ye, qt), t);
                    break
                }
                Fn(e, Ye, qt);
                break;
            case 4:
                if (pn(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                s = -1; 0 < r; ) {
                    var o = 31 - _t(r);
                    i = 1 << o,
                    o = t[o],
                    o > s && (s = o),
                    r &= ~i
                }
                if (r = s,
                r = ge() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Fw(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = Il(Fn.bind(null, e, Ye, qt), r);
                    break
                }
                Fn(e, Ye, qt);
                break;
            case 5:
                Fn(e, Ye, qt);
                break;
            default:
                throw Error(T(329))
            }
        }
    }
    return Je(e, ge()),
    e.callbackNode === n ? O0.bind(null, e) : null
}
function su(e, t) {
    var n = Es;
    return e.current.memoizedState.isDehydrated && (qn(e, t).flags |= 256),
    e = _o(e, t),
    e !== 2 && (t = Ye,
    Ye = n,
    t !== null && iu(t)),
    e
}
function iu(e) {
    Ye === null ? Ye = e : Ye.push.apply(Ye, e)
}
function Bw(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
            n !== null))
                for (var r = 0; r < n.length; r++) {
                    var s = n[r]
                      , i = s.getSnapshot;
                    s = s.value;
                    try {
                        if (!At(i(), s))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
        t.subtreeFlags & 16384 && n !== null)
            n.return = t,
            t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function pn(e, t) {
    for (t &= ~xc,
    t &= ~Qo,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - _t(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function Ff(e) {
    if (Y & 6)
        throw Error(T(327));
    Dr();
    var t = fo(e, 0);
    if (!(t & 1))
        return Je(e, ge()),
        null;
    var n = _o(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = _l(e);
        r !== 0 && (t = r,
        n = su(e, r))
    }
    if (n === 1)
        throw n = Ys,
        qn(e, 0),
        pn(e, t),
        Je(e, ge()),
        n;
    if (n === 6)
        throw Error(T(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    Fn(e, Ye, qt),
    Je(e, ge()),
    null
}
function wc(e, t) {
    var n = Y;
    Y |= 1;
    try {
        return e(t)
    } finally {
        Y = n,
        Y === 0 && (Br = ge() + 500,
        qo && Dn())
    }
}
function tr(e) {
    gn !== null && gn.tag === 0 && !(Y & 6) && Dr();
    var t = Y;
    Y |= 1;
    var n = wt.transition
      , r = Q;
    try {
        if (wt.transition = null,
        Q = 1,
        e)
            return e()
    } finally {
        Q = r,
        wt.transition = n,
        Y = t,
        !(Y & 6) && Dn()
    }
}
function kc() {
    rt = br.current,
    te(br)
}
function qn(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    gw(n)),
    we !== null)
        for (n = we.return; n !== null; ) {
            var r = n;
            switch (tc(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && yo();
                break;
            case 3:
                Ir(),
                te(Xe),
                te(Be),
                cc();
                break;
            case 5:
                uc(r);
                break;
            case 4:
                Ir();
                break;
            case 13:
                te(oe);
                break;
            case 19:
                te(oe);
                break;
            case 10:
                ic(r.type._context);
                break;
            case 22:
            case 23:
                kc()
            }
            n = n.return
        }
    if (je = e,
    we = e = Nn(e.current, null),
    Re = rt = t,
    Ce = 0,
    Ys = null,
    xc = Qo = er = 0,
    Ye = Es = null,
    $n !== null) {
        for (t = 0; t < $n.length; t++)
            if (n = $n[t],
            r = n.interleaved,
            r !== null) {
                n.interleaved = null;
                var s = r.next
                  , i = n.pending;
                if (i !== null) {
                    var o = i.next;
                    i.next = s,
                    r.next = o
                }
                n.pending = r
            }
        $n = null
    }
    return e
}
function V0(e, t) {
    do {
        var n = we;
        try {
            if (sc(),
            Gi.current = Eo,
            No) {
                for (var r = le.memoizedState; r !== null; ) {
                    var s = r.queue;
                    s !== null && (s.pending = null),
                    r = r.next
                }
                No = !1
            }
            if (Zn = 0,
            Ee = Se = le = null,
            Cs = !1,
            Ws = 0,
            yc.current = null,
            n === null || n.return === null) {
                Ce = 1,
                Ys = t,
                we = null;
                break
            }
            e: {
                var i = e
                  , o = n.return
                  , a = n
                  , l = t;
                if (t = Re,
                a.flags |= 32768,
                l !== null && typeof l == "object" && typeof l.then == "function") {
                    var u = l
                      , f = a
                      , d = f.tag;
                    if (!(f.mode & 1) && (d === 0 || d === 11 || d === 15)) {
                        var h = f.alternate;
                        h ? (f.updateQueue = h.updateQueue,
                        f.memoizedState = h.memoizedState,
                        f.lanes = h.lanes) : (f.updateQueue = null,
                        f.memoizedState = null)
                    }
                    var y = Ef(o);
                    if (y !== null) {
                        y.flags &= -257,
                        jf(y, o, a, i, t),
                        y.mode & 1 && Nf(i, u, t),
                        t = y,
                        l = u;
                        var x = t.updateQueue;
                        if (x === null) {
                            var g = new Set;
                            g.add(l),
                            t.updateQueue = g
                        } else
                            x.add(l);
                        break e
                    } else {
                        if (!(t & 1)) {
                            Nf(i, u, t),
                            bc();
                            break e
                        }
                        l = Error(T(426))
                    }
                } else if (se && a.mode & 1) {
                    var k = Ef(o);
                    if (k !== null) {
                        !(k.flags & 65536) && (k.flags |= 256),
                        jf(k, o, a, i, t),
                        nc(Fr(l, a));
                        break e
                    }
                }
                i = l = Fr(l, a),
                Ce !== 4 && (Ce = 2),
                Es === null ? Es = [i] : Es.push(i),
                i = o;
                do {
                    switch (i.tag) {
                    case 3:
                        i.flags |= 65536,
                        t &= -t,
                        i.lanes |= t;
                        var p = w0(i, l, t);
                        vf(i, p);
                        break e;
                    case 1:
                        a = l;
                        var m = i.type
                          , v = i.stateNode;
                        if (!(i.flags & 128) && (typeof m.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (Sn === null || !Sn.has(v)))) {
                            i.flags |= 65536,
                            t &= -t,
                            i.lanes |= t;
                            var w = k0(i, a, t);
                            vf(i, w);
                            break e
                        }
                    }
                    i = i.return
                } while (i !== null)
            }
            B0(n)
        } catch (S) {
            t = S,
            we === n && n !== null && (we = n = n.return);
            continue
        }
        break
    } while (!0)
}
function I0() {
    var e = jo.current;
    return jo.current = Eo,
    e === null ? Eo : e
}
function bc() {
    (Ce === 0 || Ce === 3 || Ce === 2) && (Ce = 4),
    je === null || !(er & 268435455) && !(Qo & 268435455) || pn(je, Re)
}
function _o(e, t) {
    var n = Y;
    Y |= 2;
    var r = I0();
    (je !== e || Re !== t) && (qt = null,
    qn(e, t));
    do
        try {
            zw();
            break
        } catch (s) {
            V0(e, s)
        }
    while (!0);
    if (sc(),
    Y = n,
    jo.current = r,
    we !== null)
        throw Error(T(261));
    return je = null,
    Re = 0,
    Ce
}
function zw() {
    for (; we !== null; )
        F0(we)
}
function Uw() {
    for (; we !== null && !hv(); )
        F0(we)
}
function F0(e) {
    var t = U0(e.alternate, e, rt);
    e.memoizedProps = e.pendingProps,
    t === null ? B0(e) : we = t,
    yc.current = null
}
function B0(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = Lw(n, t),
            n !== null) {
                n.flags &= 32767,
                we = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                Ce = 6,
                we = null;
                return
            }
        } else if (n = Mw(n, t, rt),
        n !== null) {
            we = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            we = t;
            return
        }
        we = t = e
    } while (t !== null);
    Ce === 0 && (Ce = 5)
}
function Fn(e, t, n) {
    var r = Q
      , s = wt.transition;
    try {
        wt.transition = null,
        Q = 1,
        $w(e, t, n, r)
    } finally {
        wt.transition = s,
        Q = r
    }
    return null
}
function $w(e, t, n, r) {
    do
        Dr();
    while (gn !== null);
    if (Y & 6)
        throw Error(T(327));
    n = e.finishedWork;
    var s = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
        throw Error(T(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (Sv(e, i),
    e === je && (we = je = null,
    Re = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Li || (Li = !0,
    $0(co, function() {
        return Dr(),
        null
    })),
    i = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || i) {
        i = wt.transition,
        wt.transition = null;
        var o = Q;
        Q = 1;
        var a = Y;
        Y |= 4,
        yc.current = null,
        Vw(e, n),
        M0(n, e),
        uw(Ol),
        ho = !!Ll,
        Ol = Ll = null,
        e.current = n,
        Iw(n),
        pv(),
        Y = a,
        Q = o,
        wt.transition = i
    } else
        e.current = n;
    if (Li && (Li = !1,
    gn = e,
    Po = s),
    i = e.pendingLanes,
    i === 0 && (Sn = null),
    yv(n.stateNode),
    Je(e, ge()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            s = t[n],
            r(s.value, {
                componentStack: s.stack,
                digest: s.digest
            });
    if (To)
        throw To = !1,
        e = nu,
        nu = null,
        e;
    return Po & 1 && e.tag !== 0 && Dr(),
    i = e.pendingLanes,
    i & 1 ? e === ru ? js++ : (js = 0,
    ru = e) : js = 0,
    Dn(),
    null
}
function Dr() {
    if (gn !== null) {
        var e = wm(Po)
          , t = wt.transition
          , n = Q;
        try {
            if (wt.transition = null,
            Q = 16 > e ? 16 : e,
            gn === null)
                var r = !1;
            else {
                if (e = gn,
                gn = null,
                Po = 0,
                Y & 6)
                    throw Error(T(331));
                var s = Y;
                for (Y |= 4,
                A = e.current; A !== null; ) {
                    var i = A
                      , o = i.child;
                    if (A.flags & 16) {
                        var a = i.deletions;
                        if (a !== null) {
                            for (var l = 0; l < a.length; l++) {
                                var u = a[l];
                                for (A = u; A !== null; ) {
                                    var f = A;
                                    switch (f.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Ns(8, f, i)
                                    }
                                    var d = f.child;
                                    if (d !== null)
                                        d.return = f,
                                        A = d;
                                    else
                                        for (; A !== null; ) {
                                            f = A;
                                            var h = f.sibling
                                              , y = f.return;
                                            if (R0(f),
                                            f === u) {
                                                A = null;
                                                break
                                            }
                                            if (h !== null) {
                                                h.return = y,
                                                A = h;
                                                break
                                            }
                                            A = y
                                        }
                                }
                            }
                            var x = i.alternate;
                            if (x !== null) {
                                var g = x.child;
                                if (g !== null) {
                                    x.child = null;
                                    do {
                                        var k = g.sibling;
                                        g.sibling = null,
                                        g = k
                                    } while (g !== null)
                                }
                            }
                            A = i
                        }
                    }
                    if (i.subtreeFlags & 2064 && o !== null)
                        o.return = i,
                        A = o;
                    else
                        e: for (; A !== null; ) {
                            if (i = A,
                            i.flags & 2048)
                                switch (i.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Ns(9, i, i.return)
                                }
                            var p = i.sibling;
                            if (p !== null) {
                                p.return = i.return,
                                A = p;
                                break e
                            }
                            A = i.return
                        }
                }
                var m = e.current;
                for (A = m; A !== null; ) {
                    o = A;
                    var v = o.child;
                    if (o.subtreeFlags & 2064 && v !== null)
                        v.return = o,
                        A = v;
                    else
                        e: for (o = m; A !== null; ) {
                            if (a = A,
                            a.flags & 2048)
                                try {
                                    switch (a.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Xo(9, a)
                                    }
                                } catch (S) {
                                    de(a, a.return, S)
                                }
                            if (a === o) {
                                A = null;
                                break e
                            }
                            var w = a.sibling;
                            if (w !== null) {
                                w.return = a.return,
                                A = w;
                                break e
                            }
                            A = a.return
                        }
                }
                if (Y = s,
                Dn(),
                It && typeof It.onPostCommitFiberRoot == "function")
                    try {
                        It.onPostCommitFiberRoot(Uo, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            Q = n,
            wt.transition = t
        }
    }
    return !1
}
function Bf(e, t, n) {
    t = Fr(n, t),
    t = w0(e, t, 1),
    e = bn(e, t, 1),
    t = Ue(),
    e !== null && (ri(e, 1, t),
    Je(e, t))
}
function de(e, t, n) {
    if (e.tag === 3)
        Bf(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                Bf(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Sn === null || !Sn.has(r))) {
                    e = Fr(n, e),
                    e = k0(t, e, 1),
                    t = bn(t, e, 1),
                    e = Ue(),
                    t !== null && (ri(t, 1, e),
                    Je(t, e));
                    break
                }
            }
            t = t.return
        }
}
function Hw(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = Ue(),
    e.pingedLanes |= e.suspendedLanes & n,
    je === e && (Re & n) === n && (Ce === 4 || Ce === 3 && (Re & 130023424) === Re && 500 > ge() - vc ? qn(e, 0) : xc |= n),
    Je(e, t)
}
function z0(e, t) {
    t === 0 && (e.mode & 1 ? (t = Ni,
    Ni <<= 1,
    !(Ni & 130023424) && (Ni = 4194304)) : t = 1);
    var n = Ue();
    e = nn(e, t),
    e !== null && (ri(e, t, n),
    Je(e, n))
}
function Ww(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    z0(e, n)
}
function Kw(e, t) {
    var n = 0;
    switch (e.tag) {
    case 13:
        var r = e.stateNode
          , s = e.memoizedState;
        s !== null && (n = s.retryLane);
        break;
    case 19:
        r = e.stateNode;
        break;
    default:
        throw Error(T(314))
    }
    r !== null && r.delete(t),
    z0(e, n)
}
var U0;
U0 = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Xe.current)
            Ge = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return Ge = !1,
                Dw(e, t, n);
            Ge = !!(e.flags & 131072)
        }
    else
        Ge = !1,
        se && t.flags & 1048576 && Km(t, wo, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        Qi(e, t),
        e = t.pendingProps;
        var s = Lr(t, Be.current);
        Ar(t, n),
        s = fc(null, t, r, e, s, n);
        var i = hc();
        return t.flags |= 1,
        typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        Qe(r) ? (i = !0,
        xo(t)) : i = !1,
        t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null,
        ac(t),
        s.updater = Go,
        t.stateNode = s,
        s._reactInternals = t,
        Wl(t, r, e, n),
        t = Yl(null, t, r, !0, i, n)) : (t.tag = 0,
        se && i && ec(t),
        ze(null, t, s, n),
        t = t.child),
        t;
    case 16:
        r = t.elementType;
        e: {
            switch (Qi(e, t),
            e = t.pendingProps,
            s = r._init,
            r = s(r._payload),
            t.type = r,
            s = t.tag = Yw(r),
            e = jt(r, e),
            s) {
            case 0:
                t = ql(null, t, r, e, n);
                break e;
            case 1:
                t = _f(null, t, r, e, n);
                break e;
            case 11:
                t = Tf(null, t, r, e, n);
                break e;
            case 14:
                t = Pf(null, t, r, jt(r.type, e), n);
                break e
            }
            throw Error(T(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : jt(r, s),
        ql(e, t, r, s, n);
    case 1:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : jt(r, s),
        _f(e, t, r, s, n);
    case 3:
        e: {
            if (N0(t),
            e === null)
                throw Error(T(387));
            r = t.pendingProps,
            i = t.memoizedState,
            s = i.element,
            Jm(e, t),
            So(t, r, null, n);
            var o = t.memoizedState;
            if (r = o.element,
            i.isDehydrated)
                if (i = {
                    element: r,
                    isDehydrated: !1,
                    cache: o.cache,
                    pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                    transitions: o.transitions
                },
                t.updateQueue.baseState = i,
                t.memoizedState = i,
                t.flags & 256) {
                    s = Fr(Error(T(423)), t),
                    t = Rf(e, t, r, n, s);
                    break e
                } else if (r !== s) {
                    s = Fr(Error(T(424)), t),
                    t = Rf(e, t, r, n, s);
                    break e
                } else
                    for (st = kn(t.stateNode.containerInfo.firstChild),
                    it = t,
                    se = !0,
                    Pt = null,
                    n = Xm(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (Or(),
                r === s) {
                    t = rn(e, t, n);
                    break e
                }
                ze(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return Zm(t),
        e === null && Ul(t),
        r = t.type,
        s = t.pendingProps,
        i = e !== null ? e.memoizedProps : null,
        o = s.children,
        Vl(r, s) ? o = null : i !== null && Vl(r, i) && (t.flags |= 32),
        C0(e, t),
        ze(e, t, o, n),
        t.child;
    case 6:
        return e === null && Ul(t),
        null;
    case 13:
        return E0(e, t, n);
    case 4:
        return lc(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = Vr(t, null, r, n) : ze(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : jt(r, s),
        Tf(e, t, r, s, n);
    case 7:
        return ze(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return ze(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return ze(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
        e: {
            if (r = t.type._context,
            s = t.pendingProps,
            i = t.memoizedProps,
            o = s.value,
            Z(ko, r._currentValue),
            r._currentValue = o,
            i !== null)
                if (At(i.value, o)) {
                    if (i.children === s.children && !Xe.current) {
                        t = rn(e, t, n);
                        break e
                    }
                } else
                    for (i = t.child,
                    i !== null && (i.return = t); i !== null; ) {
                        var a = i.dependencies;
                        if (a !== null) {
                            o = i.child;
                            for (var l = a.firstContext; l !== null; ) {
                                if (l.context === r) {
                                    if (i.tag === 1) {
                                        l = Qt(-1, n & -n),
                                        l.tag = 2;
                                        var u = i.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var f = u.pending;
                                            f === null ? l.next = l : (l.next = f.next,
                                            f.next = l),
                                            u.pending = l
                                        }
                                    }
                                    i.lanes |= n,
                                    l = i.alternate,
                                    l !== null && (l.lanes |= n),
                                    $l(i.return, n, t),
                                    a.lanes |= n;
                                    break
                                }
                                l = l.next
                            }
                        } else if (i.tag === 10)
                            o = i.type === t.type ? null : i.child;
                        else if (i.tag === 18) {
                            if (o = i.return,
                            o === null)
                                throw Error(T(341));
                            o.lanes |= n,
                            a = o.alternate,
                            a !== null && (a.lanes |= n),
                            $l(o, n, t),
                            o = i.sibling
                        } else
                            o = i.child;
                        if (o !== null)
                            o.return = i;
                        else
                            for (o = i; o !== null; ) {
                                if (o === t) {
                                    o = null;
                                    break
                                }
                                if (i = o.sibling,
                                i !== null) {
                                    i.return = o.return,
                                    o = i;
                                    break
                                }
                                o = o.return
                            }
                        i = o
                    }
            ze(e, t, s.children, n),
            t = t.child
        }
        return t;
    case 9:
        return s = t.type,
        r = t.pendingProps.children,
        Ar(t, n),
        s = kt(s),
        r = r(s),
        t.flags |= 1,
        ze(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        s = jt(r, t.pendingProps),
        s = jt(r.type, s),
        Pf(e, t, r, s, n);
    case 15:
        return b0(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : jt(r, s),
        Qi(e, t),
        t.tag = 1,
        Qe(r) ? (e = !0,
        xo(t)) : e = !1,
        Ar(t, n),
        v0(t, r, s),
        Wl(t, r, s, n),
        Yl(null, t, r, !0, e, n);
    case 19:
        return j0(e, t, n);
    case 22:
        return S0(e, t, n)
    }
    throw Error(T(156, t.tag))
}
;
function $0(e, t) {
    return gm(e, t)
}
function qw(e, t, n, r) {
    this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function vt(e, t, n, r) {
    return new qw(e,t,n,r)
}
function Sc(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function Yw(e) {
    if (typeof e == "function")
        return Sc(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === Uu)
            return 11;
        if (e === $u)
            return 14
    }
    return 2
}
function Nn(e, t) {
    var n = e.alternate;
    return n === null ? (n = vt(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
    n.type = e.type,
    n.flags = 0,
    n.subtreeFlags = 0,
    n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function eo(e, t, n, r, s, i) {
    var o = 2;
    if (r = e,
    typeof e == "function")
        Sc(e) && (o = 1);
    else if (typeof e == "string")
        o = 5;
    else
        e: switch (e) {
        case fr:
            return Yn(n.children, s, i, t);
        case zu:
            o = 8,
            s |= 8;
            break;
        case ml:
            return e = vt(12, n, t, s | 2),
            e.elementType = ml,
            e.lanes = i,
            e;
        case gl:
            return e = vt(13, n, t, s),
            e.elementType = gl,
            e.lanes = i,
            e;
        case yl:
            return e = vt(19, n, t, s),
            e.elementType = yl,
            e.lanes = i,
            e;
        case Zp:
            return Jo(n, s, i, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case Qp:
                    o = 10;
                    break e;
                case Jp:
                    o = 9;
                    break e;
                case Uu:
                    o = 11;
                    break e;
                case $u:
                    o = 14;
                    break e;
                case dn:
                    o = 16,
                    r = null;
                    break e
                }
            throw Error(T(130, e == null ? e : typeof e, ""))
        }
    return t = vt(o, n, t, s),
    t.elementType = e,
    t.type = r,
    t.lanes = i,
    t
}
function Yn(e, t, n, r) {
    return e = vt(7, e, r, t),
    e.lanes = n,
    e
}
function Jo(e, t, n, r) {
    return e = vt(22, e, r, t),
    e.elementType = Zp,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function Ya(e, t, n) {
    return e = vt(6, e, null, t),
    e.lanes = n,
    e
}
function Ga(e, t, n) {
    return t = vt(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function Gw(e, t, n, r, s) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = Pa(0),
    this.expirationTimes = Pa(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = Pa(0),
    this.identifierPrefix = r,
    this.onRecoverableError = s,
    this.mutableSourceEagerHydrationData = null
}
function Cc(e, t, n, r, s, i, o, a, l) {
    return e = new Gw(e,t,n,a,l),
    t === 1 ? (t = 1,
    i === !0 && (t |= 8)) : t = 0,
    i = vt(3, null, null, t),
    e.current = i,
    i.stateNode = e,
    i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    ac(i),
    e
}
function Xw(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: dr,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function H0(e) {
    if (!e)
        return Tn;
    e = e._reactInternals;
    e: {
        if (sr(e) !== e || e.tag !== 1)
            throw Error(T(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (Qe(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(T(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (Qe(n))
            return Hm(e, n, t)
    }
    return t
}
function W0(e, t, n, r, s, i, o, a, l) {
    return e = Cc(n, r, !0, e, s, i, o, a, l),
    e.context = H0(null),
    n = e.current,
    r = Ue(),
    s = Cn(n),
    i = Qt(r, s),
    i.callback = t ?? null,
    bn(n, i, s),
    e.current.lanes = s,
    ri(e, s, r),
    Je(e, r),
    e
}
function Zo(e, t, n, r) {
    var s = t.current
      , i = Ue()
      , o = Cn(s);
    return n = H0(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = Qt(i, o),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = bn(s, t, o),
    e !== null && (Rt(e, s, o, i),
    Yi(e, s, o)),
    o
}
function Ro(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function zf(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function Nc(e, t) {
    zf(e, t),
    (e = e.alternate) && zf(e, t)
}
function Qw() {
    return null
}
var K0 = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function Ec(e) {
    this._internalRoot = e
}
ea.prototype.render = Ec.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(T(409));
    Zo(e, t, null, null)
}
;
ea.prototype.unmount = Ec.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        tr(function() {
            Zo(null, e, null, null)
        }),
        t[tn] = null
    }
}
;
function ea(e) {
    this._internalRoot = e
}
ea.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Sm();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < hn.length && t !== 0 && t < hn[n].priority; n++)
            ;
        hn.splice(n, 0, e),
        n === 0 && Nm(e)
    }
}
;
function jc(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function ta(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function Uf() {}
function Jw(e, t, n, r, s) {
    if (s) {
        if (typeof r == "function") {
            var i = r;
            r = function() {
                var u = Ro(o);
                i.call(u)
            }
        }
        var o = W0(t, r, e, 0, null, !1, !1, "", Uf);
        return e._reactRootContainer = o,
        e[tn] = o.current,
        Bs(e.nodeType === 8 ? e.parentNode : e),
        tr(),
        o
    }
    for (; s = e.lastChild; )
        e.removeChild(s);
    if (typeof r == "function") {
        var a = r;
        r = function() {
            var u = Ro(l);
            a.call(u)
        }
    }
    var l = Cc(e, 0, !1, null, null, !1, !1, "", Uf);
    return e._reactRootContainer = l,
    e[tn] = l.current,
    Bs(e.nodeType === 8 ? e.parentNode : e),
    tr(function() {
        Zo(t, l, n, r)
    }),
    l
}
function na(e, t, n, r, s) {
    var i = n._reactRootContainer;
    if (i) {
        var o = i;
        if (typeof s == "function") {
            var a = s;
            s = function() {
                var l = Ro(o);
                a.call(l)
            }
        }
        Zo(t, o, e, s)
    } else
        o = Jw(n, t, e, s, r);
    return Ro(o)
}
km = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = ps(t.pendingLanes);
            n !== 0 && (Ku(t, n | 1),
            Je(t, ge()),
            !(Y & 6) && (Br = ge() + 500,
            Dn()))
        }
        break;
    case 13:
        tr(function() {
            var r = nn(e, 1);
            if (r !== null) {
                var s = Ue();
                Rt(r, e, 1, s)
            }
        }),
        Nc(e, 1)
    }
}
;
qu = function(e) {
    if (e.tag === 13) {
        var t = nn(e, 134217728);
        if (t !== null) {
            var n = Ue();
            Rt(t, e, 134217728, n)
        }
        Nc(e, 134217728)
    }
}
;
bm = function(e) {
    if (e.tag === 13) {
        var t = Cn(e)
          , n = nn(e, t);
        if (n !== null) {
            var r = Ue();
            Rt(n, e, t, r)
        }
        Nc(e, t)
    }
}
;
Sm = function() {
    return Q
}
;
Cm = function(e, t) {
    var n = Q;
    try {
        return Q = e,
        t()
    } finally {
        Q = n
    }
}
;
jl = function(e, t, n) {
    switch (t) {
    case "input":
        if (wl(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var s = Ko(r);
                    if (!s)
                        throw Error(T(90));
                    tm(r),
                    wl(r, s)
                }
            }
        }
        break;
    case "textarea":
        rm(e, n);
        break;
    case "select":
        t = n.value,
        t != null && Tr(e, !!n.multiple, t, !1)
    }
}
;
cm = wc;
dm = tr;
var Zw = {
    usingClientEntryPoint: !1,
    Events: [ii, gr, Ko, lm, um, wc]
}
  , us = {
    findFiberByHostInstance: Un,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , e1 = {
    bundleType: us.bundleType,
    version: us.version,
    rendererPackageName: us.rendererPackageName,
    rendererConfig: us.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: on.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = pm(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: us.findFiberByHostInstance || Qw,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Oi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Oi.isDisabled && Oi.supportsFiber)
        try {
            Uo = Oi.inject(e1),
            It = Oi
        } catch {}
}
ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Zw;
ut.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!jc(t))
        throw Error(T(200));
    return Xw(e, t, null, n)
}
;
ut.createRoot = function(e, t) {
    if (!jc(e))
        throw Error(T(299));
    var n = !1
      , r = ""
      , s = K0;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
    t = Cc(e, 1, !1, null, null, n, !1, r, s),
    e[tn] = t.current,
    Bs(e.nodeType === 8 ? e.parentNode : e),
    new Ec(t)
}
;
ut.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(T(188)) : (e = Object.keys(e).join(","),
        Error(T(268, e)));
    return e = pm(t),
    e = e === null ? null : e.stateNode,
    e
}
;
ut.flushSync = function(e) {
    return tr(e)
}
;
ut.hydrate = function(e, t, n) {
    if (!ta(t))
        throw Error(T(200));
    return na(null, e, t, !0, n)
}
;
ut.hydrateRoot = function(e, t, n) {
    if (!jc(e))
        throw Error(T(405));
    var r = n != null && n.hydratedSources || null
      , s = !1
      , i = ""
      , o = K0;
    if (n != null && (n.unstable_strictMode === !0 && (s = !0),
    n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    t = W0(t, null, e, 1, n ?? null, s, !1, i, o),
    e[tn] = t.current,
    Bs(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            s = n._getVersion,
            s = s(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, s] : t.mutableSourceEagerHydrationData.push(n, s);
    return new ea(t)
}
;
ut.render = function(e, t, n) {
    if (!ta(t))
        throw Error(T(200));
    return na(null, e, t, !1, n)
}
;
ut.unmountComponentAtNode = function(e) {
    if (!ta(e))
        throw Error(T(40));
    return e._reactRootContainer ? (tr(function() {
        na(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[tn] = null
        })
    }),
    !0) : !1
}
;
ut.unstable_batchedUpdates = wc;
ut.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!ta(n))
        throw Error(T(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(T(38));
    return na(e, t, n, !1, r)
}
;
ut.version = "18.3.1-next-f1338f8080-20240426";
function q0() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(q0)
        } catch (e) {
            console.error(e)
        }
}
q0(),
qp.exports = ut;
var Y0 = qp.exports;
const t1 = Lp(Y0);
var G0, $f = Y0;
G0 = $f.createRoot,
$f.hydrateRoot;
/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Gs() {
    return Gs = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Gs.apply(this, arguments)
}
var yn;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(yn || (yn = {}));
const Hf = "popstate";
function n1(e) {
    e === void 0 && (e = {});
    function t(r, s) {
        let {pathname: i, search: o, hash: a} = r.location;
        return ou("", {
            pathname: i,
            search: o,
            hash: a
        }, s.state && s.state.usr || null, s.state && s.state.key || "default")
    }
    function n(r, s) {
        return typeof s == "string" ? s : Ao(s)
    }
    return s1(t, n, null, e)
}
function ye(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function Tc(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function r1() {
    return Math.random().toString(36).substr(2, 8)
}
function Wf(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function ou(e, t, n, r) {
    return n === void 0 && (n = null),
    Gs({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? Yr(t) : t, {
        state: n,
        key: t && t.key || r || r1()
    })
}
function Ao(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function Yr(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function s1(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: s=document.defaultView, v5Compat: i=!1} = r
      , o = s.history
      , a = yn.Pop
      , l = null
      , u = f();
    u == null && (u = 0,
    o.replaceState(Gs({}, o.state, {
        idx: u
    }), ""));
    function f() {
        return (o.state || {
            idx: null
        }).idx
    }
    function d() {
        a = yn.Pop;
        let k = f()
          , p = k == null ? null : k - u;
        u = k,
        l && l({
            action: a,
            location: g.location,
            delta: p
        })
    }
    function h(k, p) {
        a = yn.Push;
        let m = ou(g.location, k, p);
        u = f() + 1;
        let v = Wf(m, u)
          , w = g.createHref(m);
        try {
            o.pushState(v, "", w)
        } catch (S) {
            if (S instanceof DOMException && S.name === "DataCloneError")
                throw S;
            s.location.assign(w)
        }
        i && l && l({
            action: a,
            location: g.location,
            delta: 1
        })
    }
    function y(k, p) {
        a = yn.Replace;
        let m = ou(g.location, k, p);
        u = f();
        let v = Wf(m, u)
          , w = g.createHref(m);
        o.replaceState(v, "", w),
        i && l && l({
            action: a,
            location: g.location,
            delta: 0
        })
    }
    function x(k) {
        let p = s.location.origin !== "null" ? s.location.origin : s.location.href
          , m = typeof k == "string" ? k : Ao(k);
        return m = m.replace(/ $/, "%20"),
        ye(p, "No window.location.(origin|href) available to create URL for href: " + m),
        new URL(m,p)
    }
    let g = {
        get action() {
            return a
        },
        get location() {
            return e(s, o)
        },
        listen(k) {
            if (l)
                throw new Error("A history only accepts one active listener");
            return s.addEventListener(Hf, d),
            l = k,
            () => {
                s.removeEventListener(Hf, d),
                l = null
            }
        },
        createHref(k) {
            return t(s, k)
        },
        createURL: x,
        encodeLocation(k) {
            let p = x(k);
            return {
                pathname: p.pathname,
                search: p.search,
                hash: p.hash
            }
        },
        push: h,
        replace: y,
        go(k) {
            return o.go(k)
        }
    };
    return g
}
var Kf;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(Kf || (Kf = {}));
function i1(e, t, n) {
    return n === void 0 && (n = "/"),
    o1(e, t, n)
}
function o1(e, t, n, r) {
    let s = typeof t == "string" ? Yr(t) : t
      , i = Pc(s.pathname || "/", n);
    if (i == null)
        return null;
    let o = X0(e);
    a1(o);
    let a = null;
    for (let l = 0; a == null && l < o.length; ++l) {
        let u = v1(i);
        a = g1(o[l], u)
    }
    return a
}
function X0(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
    let s = (i, o, a) => {
        let l = {
            relativePath: a === void 0 ? i.path || "" : a,
            caseSensitive: i.caseSensitive === !0,
            childrenIndex: o,
            route: i
        };
        l.relativePath.startsWith("/") && (ye(l.relativePath.startsWith(r), 'Absolute route path "' + l.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        l.relativePath = l.relativePath.slice(r.length));
        let u = En([r, l.relativePath])
          , f = n.concat(l);
        i.children && i.children.length > 0 && (ye(i.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
        X0(i.children, t, f, u)),
        !(i.path == null && !i.index) && t.push({
            path: u,
            score: p1(u, i.index),
            routesMeta: f
        })
    }
    ;
    return e.forEach( (i, o) => {
        var a;
        if (i.path === "" || !((a = i.path) != null && a.includes("?")))
            s(i, o);
        else
            for (let l of Q0(i.path))
                s(i, o, l)
    }
    ),
    t
}
function Q0(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , s = n.endsWith("?")
      , i = n.replace(/\?$/, "");
    if (r.length === 0)
        return s ? [i, ""] : [i];
    let o = Q0(r.join("/"))
      , a = [];
    return a.push(...o.map(l => l === "" ? i : [i, l].join("/"))),
    s && a.push(...o),
    a.map(l => e.startsWith("/") && l === "" ? "/" : l)
}
function a1(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : m1(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const l1 = /^:[\w-]+$/
  , u1 = 3
  , c1 = 2
  , d1 = 1
  , f1 = 10
  , h1 = -2
  , qf = e => e === "*";
function p1(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(qf) && (r += h1),
    t && (r += c1),
    n.filter(s => !qf(s)).reduce( (s, i) => s + (l1.test(i) ? u1 : i === "" ? d1 : f1), r)
}
function m1(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, s) => r === t[s]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function g1(e, t, n) {
    let {routesMeta: r} = e
      , s = {}
      , i = "/"
      , o = [];
    for (let a = 0; a < r.length; ++a) {
        let l = r[a]
          , u = a === r.length - 1
          , f = i === "/" ? t : t.slice(i.length) || "/"
          , d = y1({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: u
        }, f)
          , h = l.route;
        if (!d)
            return null;
        Object.assign(s, d.params),
        o.push({
            params: s,
            pathname: En([i, d.pathname]),
            pathnameBase: C1(En([i, d.pathnameBase])),
            route: h
        }),
        d.pathnameBase !== "/" && (i = En([i, d.pathnameBase]))
    }
    return o
}
function y1(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = x1(e.path, e.caseSensitive, e.end)
      , s = t.match(n);
    if (!s)
        return null;
    let i = s[0]
      , o = i.replace(/(.)\/+$/, "$1")
      , a = s.slice(1);
    return {
        params: r.reduce( (u, f, d) => {
            let {paramName: h, isOptional: y} = f;
            if (h === "*") {
                let g = a[d] || "";
                o = i.slice(0, i.length - g.length).replace(/(.)\/+$/, "$1")
            }
            const x = a[d];
            return y && !x ? u[h] = void 0 : u[h] = (x || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: i,
        pathnameBase: o,
        pattern: e
    }
}
function x1(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Tc(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = []
      , s = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (o, a, l) => (r.push({
        paramName: a,
        isOptional: l != null
    }),
    l ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }),
    s += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? s += "\\/*$" : e !== "" && e !== "/" && (s += "(?:(?=\\/|$))"),
    [new RegExp(s,t ? void 0 : "i"), r]
}
function v1(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Tc(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function Pc(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
const w1 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , k1 = e => w1.test(e);
function b1(e, t) {
    t === void 0 && (t = "/");
    let {pathname: n, search: r="", hash: s=""} = typeof e == "string" ? Yr(e) : e, i;
    if (n)
        if (k1(n))
            i = n;
        else {
            if (n.includes("//")) {
                let o = n;
                n = n.replace(/\/\/+/g, "/"),
                Tc(!1, "Pathnames cannot have embedded double slashes - normalizing " + (o + " -> " + n))
            }
            n.startsWith("/") ? i = Yf(n.substring(1), "/") : i = Yf(n, t)
        }
    else
        i = t;
    return {
        pathname: i,
        search: N1(r),
        hash: E1(s)
    }
}
function Yf(e, t) {
    let n = t.replace(/\/+$/, "").split("/");
    return e.split("/").forEach(s => {
        s === ".." ? n.length > 1 && n.pop() : s !== "." && n.push(s)
    }
    ),
    n.length > 1 ? n.join("/") : "/"
}
function Xa(e, t, n, r) {
    return "Cannot include a '" + e + "' character in a manually specified " + ("`to." + t + "` field [" + JSON.stringify(r) + "].  Please separate it out to the ") + ("`to." + n + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.'
}
function S1(e) {
    return e.filter( (t, n) => n === 0 || t.route.path && t.route.path.length > 0)
}
function _c(e, t) {
    let n = S1(e);
    return t ? n.map( (r, s) => s === n.length - 1 ? r.pathname : r.pathnameBase) : n.map(r => r.pathnameBase)
}
function Rc(e, t, n, r) {
    r === void 0 && (r = !1);
    let s;
    typeof e == "string" ? s = Yr(e) : (s = Gs({}, e),
    ye(!s.pathname || !s.pathname.includes("?"), Xa("?", "pathname", "search", s)),
    ye(!s.pathname || !s.pathname.includes("#"), Xa("#", "pathname", "hash", s)),
    ye(!s.search || !s.search.includes("#"), Xa("#", "search", "hash", s)));
    let i = e === "" || s.pathname === "", o = i ? "/" : s.pathname, a;
    if (o == null)
        a = n;
    else {
        let d = t.length - 1;
        if (!r && o.startsWith("..")) {
            let h = o.split("/");
            for (; h[0] === ".."; )
                h.shift(),
                d -= 1;
            s.pathname = h.join("/")
        }
        a = d >= 0 ? t[d] : "/"
    }
    let l = b1(s, a)
      , u = o && o !== "/" && o.endsWith("/")
      , f = (i || o === ".") && n.endsWith("/");
    return !l.pathname.endsWith("/") && (u || f) && (l.pathname += "/"),
    l
}
const En = e => e.join("/").replace(/\/\/+/g, "/")
  , C1 = e => e.replace(/\/+$/, "").replace(/^\/*/, "/")
  , N1 = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e
  , E1 = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;
function j1(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
const J0 = ["post", "put", "patch", "delete"];
new Set(J0);
const T1 = ["get", ...J0];
new Set(T1);
/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Xs() {
    return Xs = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Xs.apply(this, arguments)
}
const Ac = b.createContext(null)
  , P1 = b.createContext(null)
  , Mn = b.createContext(null)
  , ra = b.createContext(null)
  , an = b.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , Z0 = b.createContext(null);
function _1(e, t) {
    let {relative: n} = t === void 0 ? {} : t;
    Gr() || ye(!1);
    let {basename: r, navigator: s} = b.useContext(Mn)
      , {hash: i, pathname: o, search: a} = tg(e, {
        relative: n
    })
      , l = o;
    return r !== "/" && (l = o === "/" ? r : En([r, o])),
    s.createHref({
        pathname: l,
        search: a,
        hash: i
    })
}
function Gr() {
    return b.useContext(ra) != null
}
function Xr() {
    return Gr() || ye(!1),
    b.useContext(ra).location
}
function eg(e) {
    b.useContext(Mn).static || b.useLayoutEffect(e)
}
function Qr() {
    let {isDataRoute: e} = b.useContext(an);
    return e ? W1() : R1()
}
function R1() {
    Gr() || ye(!1);
    let e = b.useContext(Ac)
      , {basename: t, future: n, navigator: r} = b.useContext(Mn)
      , {matches: s} = b.useContext(an)
      , {pathname: i} = Xr()
      , o = JSON.stringify(_c(s, n.v7_relativeSplatPath))
      , a = b.useRef(!1);
    return eg( () => {
        a.current = !0
    }
    ),
    b.useCallback(function(u, f) {
        if (f === void 0 && (f = {}),
        !a.current)
            return;
        if (typeof u == "number") {
            r.go(u);
            return
        }
        let d = Rc(u, JSON.parse(o), i, f.relative === "path");
        e == null && t !== "/" && (d.pathname = d.pathname === "/" ? t : En([t, d.pathname])),
        (f.replace ? r.replace : r.push)(d, f.state, f)
    }, [t, r, o, i, e])
}
const A1 = b.createContext(null);
function D1(e) {
    let t = b.useContext(an).outlet;
    return t && b.createElement(A1.Provider, {
        value: e
    }, t)
}
function tg(e, t) {
    let {relative: n} = t === void 0 ? {} : t
      , {future: r} = b.useContext(Mn)
      , {matches: s} = b.useContext(an)
      , {pathname: i} = Xr()
      , o = JSON.stringify(_c(s, r.v7_relativeSplatPath));
    return b.useMemo( () => Rc(e, JSON.parse(o), i, n === "path"), [e, o, i, n])
}
function M1(e, t) {
    return L1(e, t)
}
function L1(e, t, n, r) {
    Gr() || ye(!1);
    let {navigator: s} = b.useContext(Mn)
      , {matches: i} = b.useContext(an)
      , o = i[i.length - 1]
      , a = o ? o.params : {};
    o && o.pathname;
    let l = o ? o.pathnameBase : "/";
    o && o.route;
    let u = Xr(), f;
    if (t) {
        var d;
        let k = typeof t == "string" ? Yr(t) : t;
        l === "/" || (d = k.pathname) != null && d.startsWith(l) || ye(!1),
        f = k
    } else
        f = u;
    let h = f.pathname || "/"
      , y = h;
    if (l !== "/") {
        let k = l.replace(/^\//, "").split("/");
        y = "/" + h.replace(/^\//, "").split("/").slice(k.length).join("/")
    }
    let x = i1(e, {
        pathname: y
    })
      , g = B1(x && x.map(k => Object.assign({}, k, {
        params: Object.assign({}, a, k.params),
        pathname: En([l, s.encodeLocation ? s.encodeLocation(k.pathname).pathname : k.pathname]),
        pathnameBase: k.pathnameBase === "/" ? l : En([l, s.encodeLocation ? s.encodeLocation(k.pathnameBase).pathname : k.pathnameBase])
    })), i, n, r);
    return t && g ? b.createElement(ra.Provider, {
        value: {
            location: Xs({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, f),
            navigationType: yn.Pop
        }
    }, g) : g
}
function O1() {
    let e = H1()
      , t = j1(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , s = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return b.createElement(b.Fragment, null, b.createElement("h2", null, "Unexpected Application Error!"), b.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? b.createElement("pre", {
        style: s
    }, n) : null, null)
}
const V1 = b.createElement(O1, null);
class I1 extends b.Component {
    constructor(t) {
        super(t),
        this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? b.createElement(an.Provider, {
            value: this.props.routeContext
        }, b.createElement(Z0.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function F1(e) {
    let {routeContext: t, match: n, children: r} = e
      , s = b.useContext(Ac);
    return s && s.static && s.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (s.staticContext._deepestRenderedBoundaryId = n.route.id),
    b.createElement(an.Provider, {
        value: t
    }, r)
}
function B1(e, t, n, r) {
    var s;
    if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
        var i;
        if (!n)
            return null;
        if (n.errors)
            e = n.matches;
        else if ((i = r) != null && i.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
            e = n.matches;
        else
            return null
    }
    let o = e
      , a = (s = n) == null ? void 0 : s.errors;
    if (a != null) {
        let f = o.findIndex(d => d.route.id && (a == null ? void 0 : a[d.route.id]) !== void 0);
        f >= 0 || ye(!1),
        o = o.slice(0, Math.min(o.length, f + 1))
    }
    let l = !1
      , u = -1;
    if (n && r && r.v7_partialHydration)
        for (let f = 0; f < o.length; f++) {
            let d = o[f];
            if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (u = f),
            d.route.id) {
                let {loaderData: h, errors: y} = n
                  , x = d.route.loader && h[d.route.id] === void 0 && (!y || y[d.route.id] === void 0);
                if (d.route.lazy || x) {
                    l = !0,
                    u >= 0 ? o = o.slice(0, u + 1) : o = [o[0]];
                    break
                }
            }
        }
    return o.reduceRight( (f, d, h) => {
        let y, x = !1, g = null, k = null;
        n && (y = a && d.route.id ? a[d.route.id] : void 0,
        g = d.route.errorElement || V1,
        l && (u < 0 && h === 0 ? (K1("route-fallback"),
        x = !0,
        k = null) : u === h && (x = !0,
        k = d.route.hydrateFallbackElement || null)));
        let p = t.concat(o.slice(0, h + 1))
          , m = () => {
            let v;
            return y ? v = g : x ? v = k : d.route.Component ? v = b.createElement(d.route.Component, null) : d.route.element ? v = d.route.element : v = f,
            b.createElement(F1, {
                match: d,
                routeContext: {
                    outlet: f,
                    matches: p,
                    isDataRoute: n != null
                },
                children: v
            })
        }
        ;
        return n && (d.route.ErrorBoundary || d.route.errorElement || h === 0) ? b.createElement(I1, {
            location: n.location,
            revalidation: n.revalidation,
            component: g,
            error: y,
            children: m(),
            routeContext: {
                outlet: null,
                matches: p,
                isDataRoute: !0
            }
        }) : m()
    }
    , null)
}
var ng = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e
}(ng || {})
  , rg = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e.UseRouteId = "useRouteId",
    e
}(rg || {});
function z1(e) {
    let t = b.useContext(Ac);
    return t || ye(!1),
    t
}
function U1(e) {
    let t = b.useContext(P1);
    return t || ye(!1),
    t
}
function $1(e) {
    let t = b.useContext(an);
    return t || ye(!1),
    t
}
function sg(e) {
    let t = $1()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || ye(!1),
    n.route.id
}
function H1() {
    var e;
    let t = b.useContext(Z0)
      , n = U1()
      , r = sg();
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function W1() {
    let {router: e} = z1(ng.UseNavigateStable)
      , t = sg(rg.UseNavigateStable)
      , n = b.useRef(!1);
    return eg( () => {
        n.current = !0
    }
    ),
    b.useCallback(function(s, i) {
        i === void 0 && (i = {}),
        n.current && (typeof s == "number" ? e.navigate(s) : e.navigate(s, Xs({
            fromRouteId: t
        }, i)))
    }, [e, t])
}
const Gf = {};
function K1(e, t, n) {
    Gf[e] || (Gf[e] = !0)
}
function q1(e, t) {
    e == null || e.v7_startTransition,
    e == null || e.v7_relativeSplatPath
}
function ig(e) {
    let {to: t, replace: n, state: r, relative: s} = e;
    Gr() || ye(!1);
    let {future: i, static: o} = b.useContext(Mn)
      , {matches: a} = b.useContext(an)
      , {pathname: l} = Xr()
      , u = Qr()
      , f = Rc(t, _c(a, i.v7_relativeSplatPath), l, s === "path")
      , d = JSON.stringify(f);
    return b.useEffect( () => u(JSON.parse(d), {
        replace: n,
        state: r,
        relative: s
    }), [u, d, s, n, r]),
    null
}
function Y1(e) {
    return D1(e.context)
}
function mt(e) {
    ye(!1)
}
function G1(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: s=yn.Pop, navigator: i, static: o=!1, future: a} = e;
    Gr() && ye(!1);
    let l = t.replace(/^\/*/, "/")
      , u = b.useMemo( () => ({
        basename: l,
        navigator: i,
        static: o,
        future: Xs({
            v7_relativeSplatPath: !1
        }, a)
    }), [l, a, i, o]);
    typeof r == "string" && (r = Yr(r));
    let {pathname: f="/", search: d="", hash: h="", state: y=null, key: x="default"} = r
      , g = b.useMemo( () => {
        let k = Pc(f, l);
        return k == null ? null : {
            location: {
                pathname: k,
                search: d,
                hash: h,
                state: y,
                key: x
            },
            navigationType: s
        }
    }
    , [l, f, d, h, y, x, s]);
    return g == null ? null : b.createElement(Mn.Provider, {
        value: u
    }, b.createElement(ra.Provider, {
        children: n,
        value: g
    }))
}
function X1(e) {
    let {children: t, location: n} = e;
    return M1(au(t), n)
}
new Promise( () => {}
);
function au(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return b.Children.forEach(e, (r, s) => {
        if (!b.isValidElement(r))
            return;
        let i = [...t, s];
        if (r.type === b.Fragment) {
            n.push.apply(n, au(r.props.children, i));
            return
        }
        r.type !== mt && ye(!1),
        !r.props.index || !r.props.children || ye(!1);
        let o = {
            id: r.props.id || i.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (o.children = au(r.props.children, i)),
        n.push(o)
    }
    ),
    n
}
/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function lu() {
    return lu = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    lu.apply(this, arguments)
}
function Q1(e, t) {
    if (e == null)
        return {};
    var n = {}, r = Object.keys(e), s, i;
    for (i = 0; i < r.length; i++)
        s = r[i],
        !(t.indexOf(s) >= 0) && (n[s] = e[s]);
    return n
}
function J1(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}
function Z1(e, t) {
    return e.button === 0 && (!t || t === "_self") && !J1(e)
}
const ek = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "viewTransition"]
  , tk = "6";
try {
    window.__reactRouterVersion = tk
} catch {}
const nk = "startTransition"
  , Xf = Hx[nk];
function rk(e) {
    let {basename: t, children: n, future: r, window: s} = e
      , i = b.useRef();
    i.current == null && (i.current = n1({
        window: s,
        v5Compat: !0
    }));
    let o = i.current
      , [a,l] = b.useState({
        action: o.action,
        location: o.location
    })
      , {v7_startTransition: u} = r || {}
      , f = b.useCallback(d => {
        u && Xf ? Xf( () => l(d)) : l(d)
    }
    , [l, u]);
    return b.useLayoutEffect( () => o.listen(f), [o, f]),
    b.useEffect( () => q1(r), [r]),
    b.createElement(G1, {
        basename: t,
        children: n,
        location: a.location,
        navigationType: a.action,
        navigator: o,
        future: r
    })
}
const sk = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u"
  , ik = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , uu = b.forwardRef(function(t, n) {
    let {onClick: r, relative: s, reloadDocument: i, replace: o, state: a, target: l, to: u, preventScrollReset: f, viewTransition: d} = t, h = Q1(t, ek), {basename: y} = b.useContext(Mn), x, g = !1;
    if (typeof u == "string" && ik.test(u) && (x = u,
    sk))
        try {
            let v = new URL(window.location.href)
              , w = u.startsWith("//") ? new URL(v.protocol + u) : new URL(u)
              , S = Pc(w.pathname, y);
            w.origin === v.origin && S != null ? u = S + w.search + w.hash : g = !0
        } catch {}
    let k = _1(u, {
        relative: s
    })
      , p = ok(u, {
        replace: o,
        state: a,
        target: l,
        preventScrollReset: f,
        relative: s,
        viewTransition: d
    });
    function m(v) {
        r && r(v),
        v.defaultPrevented || p(v)
    }
    return b.createElement("a", lu({}, h, {
        href: x || k,
        onClick: g || i ? r : m,
        ref: n,
        target: l
    }))
});
var Qf;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(Qf || (Qf = {}));
var Jf;
(function(e) {
    e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(Jf || (Jf = {}));
function ok(e, t) {
    let {target: n, replace: r, state: s, preventScrollReset: i, relative: o, viewTransition: a} = t === void 0 ? {} : t
      , l = Qr()
      , u = Xr()
      , f = tg(e, {
        relative: o
    });
    return b.useCallback(d => {
        if (Z1(d, n)) {
            d.preventDefault();
            let h = r !== void 0 ? r : Ao(u) === Ao(f);
            l(e, {
                replace: h,
                state: s,
                preventScrollReset: i,
                relative: o,
                viewTransition: a
            })
        }
    }
    , [u, l, f, r, s, n, e, i, o, a])
}
function ak(e) {
    if (typeof document > "u")
        return;
    let t = document.head || document.getElementsByTagName("head")[0]
      , n = document.createElement("style");
    n.type = "text/css",
    t.appendChild(n),
    n.styleSheet ? n.styleSheet.cssText = e : n.appendChild(document.createTextNode(e))
}
const lk = e => {
    switch (e) {
    case "success":
        return dk;
    case "info":
        return hk;
    case "warning":
        return fk;
    case "error":
        return pk;
    default:
        return null
    }
}
  , uk = Array(12).fill(0)
  , ck = ({visible: e, className: t}) => _.createElement("div", {
    className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
    "data-visible": e
}, _.createElement("div", {
    className: "sonner-spinner"
}, uk.map( (n, r) => _.createElement("div", {
    className: "sonner-loading-bar",
    key: `spinner-bar-${r}`
}))))
  , dk = _.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, _.createElement("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
    clipRule: "evenodd"
}))
  , fk = _.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    height: "20",
    width: "20"
}, _.createElement("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
    clipRule: "evenodd"
}))
  , hk = _.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, _.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
    clipRule: "evenodd"
}))
  , pk = _.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, _.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
    clipRule: "evenodd"
}))
  , mk = _.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
}, _.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
}), _.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
}))
  , gk = () => {
    const [e,t] = _.useState(document.hidden);
    return _.useEffect( () => {
        const n = () => {
            t(document.hidden)
        }
        ;
        return document.addEventListener("visibilitychange", n),
        () => window.removeEventListener("visibilitychange", n)
    }
    , []),
    e
}
;
let cu = 1;
class yk {
    constructor() {
        this.subscribe = t => (this.subscribers.push(t),
        () => {
            const n = this.subscribers.indexOf(t);
            this.subscribers.splice(n, 1)
        }
        ),
        this.publish = t => {
            this.subscribers.forEach(n => n(t))
        }
        ,
        this.addToast = t => {
            this.publish(t),
            this.toasts = [...this.toasts, t]
        }
        ,
        this.create = t => {
            var n;
            const {message: r, ...s} = t
              , i = typeof (t == null ? void 0 : t.id) == "number" || ((n = t.id) == null ? void 0 : n.length) > 0 ? t.id : cu++
              , o = this.toasts.find(l => l.id === i)
              , a = t.dismissible === void 0 ? !0 : t.dismissible;
            return this.dismissedToasts.has(i) && this.dismissedToasts.delete(i),
            o ? this.toasts = this.toasts.map(l => l.id === i ? (this.publish({
                ...l,
                ...t,
                id: i,
                title: r
            }),
            {
                ...l,
                ...t,
                id: i,
                dismissible: a,
                title: r
            }) : l) : this.addToast({
                title: r,
                ...s,
                dismissible: a,
                id: i
            }),
            i
        }
        ,
        this.dismiss = t => (t ? (this.dismissedToasts.add(t),
        requestAnimationFrame( () => this.subscribers.forEach(n => n({
            id: t,
            dismiss: !0
        })))) : this.toasts.forEach(n => {
            this.subscribers.forEach(r => r({
                id: n.id,
                dismiss: !0
            }))
        }
        ),
        t),
        this.message = (t, n) => this.create({
            ...n,
            message: t
        }),
        this.error = (t, n) => this.create({
            ...n,
            message: t,
            type: "error"
        }),
        this.success = (t, n) => this.create({
            ...n,
            type: "success",
            message: t
        }),
        this.info = (t, n) => this.create({
            ...n,
            type: "info",
            message: t
        }),
        this.warning = (t, n) => this.create({
            ...n,
            type: "warning",
            message: t
        }),
        this.loading = (t, n) => this.create({
            ...n,
            type: "loading",
            message: t
        }),
        this.promise = (t, n) => {
            if (!n)
                return;
            let r;
            n.loading !== void 0 && (r = this.create({
                ...n,
                promise: t,
                type: "loading",
                message: n.loading,
                description: typeof n.description != "function" ? n.description : void 0
            }));
            const s = Promise.resolve(t instanceof Function ? t() : t);
            let i = r !== void 0, o;
            const a = s.then(async u => {
                if (o = ["resolve", u],
                _.isValidElement(u))
                    i = !1,
                    this.create({
                        id: r,
                        type: "default",
                        message: u
                    });
                else if (vk(u) && !u.ok) {
                    i = !1;
                    const d = typeof n.error == "function" ? await n.error(`HTTP error! status: ${u.status}`) : n.error
                      , h = typeof n.description == "function" ? await n.description(`HTTP error! status: ${u.status}`) : n.description
                      , x = typeof d == "object" && !_.isValidElement(d) ? d : {
                        message: d
                    };
                    this.create({
                        id: r,
                        type: "error",
                        description: h,
                        ...x
                    })
                } else if (u instanceof Error) {
                    i = !1;
                    const d = typeof n.error == "function" ? await n.error(u) : n.error
                      , h = typeof n.description == "function" ? await n.description(u) : n.description
                      , x = typeof d == "object" && !_.isValidElement(d) ? d : {
                        message: d
                    };
                    this.create({
                        id: r,
                        type: "error",
                        description: h,
                        ...x
                    })
                } else if (n.success !== void 0) {
                    i = !1;
                    const d = typeof n.success == "function" ? await n.success(u) : n.success
                      , h = typeof n.description == "function" ? await n.description(u) : n.description
                      , x = typeof d == "object" && !_.isValidElement(d) ? d : {
                        message: d
                    };
                    this.create({
                        id: r,
                        type: "success",
                        description: h,
                        ...x
                    })
                }
            }
            ).catch(async u => {
                if (o = ["reject", u],
                n.error !== void 0) {
                    i = !1;
                    const f = typeof n.error == "function" ? await n.error(u) : n.error
                      , d = typeof n.description == "function" ? await n.description(u) : n.description
                      , y = typeof f == "object" && !_.isValidElement(f) ? f : {
                        message: f
                    };
                    this.create({
                        id: r,
                        type: "error",
                        description: d,
                        ...y
                    })
                }
            }
            ).finally( () => {
                i && (this.dismiss(r),
                r = void 0),
                n.finally == null || n.finally.call(n)
            }
            )
              , l = () => new Promise( (u, f) => a.then( () => o[0] === "reject" ? f(o[1]) : u(o[1])).catch(f));
            return typeof r != "string" && typeof r != "number" ? {
                unwrap: l
            } : Object.assign(r, {
                unwrap: l
            })
        }
        ,
        this.custom = (t, n) => {
            const r = (n == null ? void 0 : n.id) || cu++;
            return this.create({
                jsx: t(r),
                id: r,
                ...n
            }),
            r
        }
        ,
        this.getActiveToasts = () => this.toasts.filter(t => !this.dismissedToasts.has(t.id)),
        this.subscribers = [],
        this.toasts = [],
        this.dismissedToasts = new Set
    }
}
const qe = new yk
  , xk = (e, t) => {
    const n = (t == null ? void 0 : t.id) || cu++;
    return qe.addToast({
        title: e,
        ...t,
        id: n
    }),
    n
}
  , vk = e => e && typeof e == "object" && "ok"in e && typeof e.ok == "boolean" && "status"in e && typeof e.status == "number"
  , wk = xk
  , kk = () => qe.toasts
  , bk = () => qe.getActiveToasts()
  , X = Object.assign(wk, {
    success: qe.success,
    info: qe.info,
    warning: qe.warning,
    error: qe.error,
    custom: qe.custom,
    message: qe.message,
    promise: qe.promise,
    dismiss: qe.dismiss,
    loading: qe.loading
}, {
    getHistory: kk,
    getToasts: bk
});
ak("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
function Vi(e) {
    return e.label !== void 0
}
const Sk = 3
  , Ck = "24px"
  , Nk = "16px"
  , Zf = 4e3
  , Ek = 356
  , jk = 14
  , Tk = 45
  , Pk = 200;
function Lt(...e) {
    return e.filter(Boolean).join(" ")
}
function _k(e) {
    const [t,n] = e.split("-")
      , r = [];
    return t && r.push(t),
    n && r.push(n),
    r
}
const Rk = e => {
    var t, n, r, s, i, o, a, l, u;
    const {invert: f, toast: d, unstyled: h, interacting: y, setHeights: x, visibleToasts: g, heights: k, index: p, toasts: m, expanded: v, removeToast: w, defaultRichColors: S, closeButton: N, style: j, cancelButtonStyle: E, actionButtonStyle: F, className: M="", descriptionClassName: G="", duration: be, position: fe, gap: he, expandByDefault: dt, classNames: H, icons: z, closeButtonAriaLabel: P="Close toast"} = e
      , [L,R] = _.useState(null)
      , [W,J] = _.useState(null)
      , [O,$] = _.useState(!1)
      , [K,re] = _.useState(!1)
      , [pe,V] = _.useState(!1)
      , [et,Ut] = _.useState(!1)
      , [$t,Ht] = _.useState(!1)
      , [ka,Wt] = _.useState(0)
      , [yx,Nd] = _.useState(0)
      , ts = _.useRef(d.duration || be || Zf)
      , Ed = _.useRef(null)
      , Kt = _.useRef(null)
      , xx = p === 0
      , vx = p + 1 <= g
      , tt = d.type
      , or = d.dismissible !== !1
      , wx = d.className || ""
      , kx = d.descriptionClassName || ""
      , yi = _.useMemo( () => k.findIndex(B => B.toastId === d.id) || 0, [k, d.id])
      , bx = _.useMemo( () => {
        var B;
        return (B = d.closeButton) != null ? B : N
    }
    , [d.closeButton, N])
      , jd = _.useMemo( () => d.duration || be || Zf, [d.duration, be])
      , ba = _.useRef(0)
      , ar = _.useRef(0)
      , Td = _.useRef(0)
      , lr = _.useRef(null)
      , [Sx,Cx] = fe.split("-")
      , Pd = _.useMemo( () => k.reduce( (B, Ne, De) => De >= yi ? B : B + Ne.height, 0), [k, yi])
      , _d = gk()
      , Nx = d.invert || f
      , Sa = tt === "loading";
    ar.current = _.useMemo( () => yi * he + Pd, [yi, Pd]),
    _.useEffect( () => {
        ts.current = jd
    }
    , [jd]),
    _.useEffect( () => {
        $(!0)
    }
    , []),
    _.useEffect( () => {
        const B = Kt.current;
        if (B) {
            const Ne = B.getBoundingClientRect().height;
            return Nd(Ne),
            x(De => [{
                toastId: d.id,
                height: Ne,
                position: d.position
            }, ...De]),
            () => x(De => De.filter(nt => nt.toastId !== d.id))
        }
    }
    , [x, d.id]),
    _.useLayoutEffect( () => {
        if (!O)
            return;
        const B = Kt.current
          , Ne = B.style.height;
        B.style.height = "auto";
        const De = B.getBoundingClientRect().height;
        B.style.height = Ne,
        Nd(De),
        x(nt => nt.find(Te => Te.toastId === d.id) ? nt.map(Te => Te.toastId === d.id ? {
            ...Te,
            height: De
        } : Te) : [{
            toastId: d.id,
            height: De,
            position: d.position
        }, ...nt])
    }
    , [O, d.title, d.description, x, d.id, d.jsx, d.action, d.cancel]);
    const ln = _.useCallback( () => {
        re(!0),
        Wt(ar.current),
        x(B => B.filter(Ne => Ne.toastId !== d.id)),
        setTimeout( () => {
            w(d)
        }
        , Pk)
    }
    , [d, w, x, ar]);
    _.useEffect( () => {
        if (d.promise && tt === "loading" || d.duration === 1 / 0 || d.type === "loading")
            return;
        let B;
        return v || y || _d ? ( () => {
            if (Td.current < ba.current) {
                const nt = new Date().getTime() - ba.current;
                ts.current = ts.current - nt
            }
            Td.current = new Date().getTime()
        }
        )() : ( () => {
            ts.current !== 1 / 0 && (ba.current = new Date().getTime(),
            B = setTimeout( () => {
                d.onAutoClose == null || d.onAutoClose.call(d, d),
                ln()
            }
            , ts.current))
        }
        )(),
        () => clearTimeout(B)
    }
    , [v, y, d, tt, _d, ln]),
    _.useEffect( () => {
        d.delete && (ln(),
        d.onDismiss == null || d.onDismiss.call(d, d))
    }
    , [ln, d.delete]);
    function Ex() {
        var B;
        if (z != null && z.loading) {
            var Ne;
            return _.createElement("div", {
                className: Lt(H == null ? void 0 : H.loader, d == null || (Ne = d.classNames) == null ? void 0 : Ne.loader, "sonner-loader"),
                "data-visible": tt === "loading"
            }, z.loading)
        }
        return _.createElement(ck, {
            className: Lt(H == null ? void 0 : H.loader, d == null || (B = d.classNames) == null ? void 0 : B.loader),
            visible: tt === "loading"
        })
    }
    const jx = d.icon || (z == null ? void 0 : z[tt]) || lk(tt);
    var Rd, Ad;
    return _.createElement("li", {
        tabIndex: 0,
        ref: Kt,
        className: Lt(M, wx, H == null ? void 0 : H.toast, d == null || (t = d.classNames) == null ? void 0 : t.toast, H == null ? void 0 : H.default, H == null ? void 0 : H[tt], d == null || (n = d.classNames) == null ? void 0 : n[tt]),
        "data-sonner-toast": "",
        "data-rich-colors": (Rd = d.richColors) != null ? Rd : S,
        "data-styled": !(d.jsx || d.unstyled || h),
        "data-mounted": O,
        "data-promise": !!d.promise,
        "data-swiped": $t,
        "data-removed": K,
        "data-visible": vx,
        "data-y-position": Sx,
        "data-x-position": Cx,
        "data-index": p,
        "data-front": xx,
        "data-swiping": pe,
        "data-dismissible": or,
        "data-type": tt,
        "data-invert": Nx,
        "data-swipe-out": et,
        "data-swipe-direction": W,
        "data-expanded": !!(v || dt && O),
        "data-testid": d.testId,
        style: {
            "--index": p,
            "--toasts-before": p,
            "--z-index": m.length - p,
            "--offset": `${K ? ka : ar.current}px`,
            "--initial-height": dt ? "auto" : `${yx}px`,
            ...j,
            ...d.style
        },
        onDragEnd: () => {
            V(!1),
            R(null),
            lr.current = null
        }
        ,
        onPointerDown: B => {
            B.button !== 2 && (Sa || !or || (Ed.current = new Date,
            Wt(ar.current),
            B.target.setPointerCapture(B.pointerId),
            B.target.tagName !== "BUTTON" && (V(!0),
            lr.current = {
                x: B.clientX,
                y: B.clientY
            })))
        }
        ,
        onPointerUp: () => {
            var B, Ne, De;
            if (et || !or)
                return;
            lr.current = null;
            const nt = Number(((B = Kt.current) == null ? void 0 : B.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0)
              , xi = Number(((Ne = Kt.current) == null ? void 0 : Ne.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0)
              , Te = new Date().getTime() - ((De = Ed.current) == null ? void 0 : De.getTime())
              , ft = L === "x" ? nt : xi
              , vi = Math.abs(ft) / Te;
            if (Math.abs(ft) >= Tk || vi > .11) {
                Wt(ar.current),
                d.onDismiss == null || d.onDismiss.call(d, d),
                J(L === "x" ? nt > 0 ? "right" : "left" : xi > 0 ? "down" : "up"),
                ln(),
                Ut(!0);
                return
            } else {
                var St, Ct;
                (St = Kt.current) == null || St.style.setProperty("--swipe-amount-x", "0px"),
                (Ct = Kt.current) == null || Ct.style.setProperty("--swipe-amount-y", "0px")
            }
            Ht(!1),
            V(!1),
            R(null)
        }
        ,
        onPointerMove: B => {
            var Ne, De, nt;
            if (!lr.current || !or || ((Ne = window.getSelection()) == null ? void 0 : Ne.toString().length) > 0)
                return;
            const Te = B.clientY - lr.current.y
              , ft = B.clientX - lr.current.x;
            var vi;
            const St = (vi = e.swipeDirections) != null ? vi : _k(fe);
            !L && (Math.abs(ft) > 1 || Math.abs(Te) > 1) && R(Math.abs(ft) > Math.abs(Te) ? "x" : "y");
            let Ct = {
                x: 0,
                y: 0
            };
            const Dd = On => 1 / (1.5 + Math.abs(On) / 20);
            if (L === "y") {
                if (St.includes("top") || St.includes("bottom"))
                    if (St.includes("top") && Te < 0 || St.includes("bottom") && Te > 0)
                        Ct.y = Te;
                    else {
                        const On = Te * Dd(Te);
                        Ct.y = Math.abs(On) < Math.abs(Te) ? On : Te
                    }
            } else if (L === "x" && (St.includes("left") || St.includes("right")))
                if (St.includes("left") && ft < 0 || St.includes("right") && ft > 0)
                    Ct.x = ft;
                else {
                    const On = ft * Dd(ft);
                    Ct.x = Math.abs(On) < Math.abs(ft) ? On : ft
                }
            (Math.abs(Ct.x) > 0 || Math.abs(Ct.y) > 0) && Ht(!0),
            (De = Kt.current) == null || De.style.setProperty("--swipe-amount-x", `${Ct.x}px`),
            (nt = Kt.current) == null || nt.style.setProperty("--swipe-amount-y", `${Ct.y}px`)
        }
    }, bx && !d.jsx && tt !== "loading" ? _.createElement("button", {
        "aria-label": P,
        "data-disabled": Sa,
        "data-close-button": !0,
        onClick: Sa || !or ? () => {}
        : () => {
            ln(),
            d.onDismiss == null || d.onDismiss.call(d, d)
        }
        ,
        className: Lt(H == null ? void 0 : H.closeButton, d == null || (r = d.classNames) == null ? void 0 : r.closeButton)
    }, (Ad = z == null ? void 0 : z.close) != null ? Ad : mk) : null, (tt || d.icon || d.promise) && d.icon !== null && ((z == null ? void 0 : z[tt]) !== null || d.icon) ? _.createElement("div", {
        "data-icon": "",
        className: Lt(H == null ? void 0 : H.icon, d == null || (s = d.classNames) == null ? void 0 : s.icon)
    }, d.promise || d.type === "loading" && !d.icon ? d.icon || Ex() : null, d.type !== "loading" ? jx : null) : null, _.createElement("div", {
        "data-content": "",
        className: Lt(H == null ? void 0 : H.content, d == null || (i = d.classNames) == null ? void 0 : i.content)
    }, _.createElement("div", {
        "data-title": "",
        className: Lt(H == null ? void 0 : H.title, d == null || (o = d.classNames) == null ? void 0 : o.title)
    }, d.jsx ? d.jsx : typeof d.title == "function" ? d.title() : d.title), d.description ? _.createElement("div", {
        "data-description": "",
        className: Lt(G, kx, H == null ? void 0 : H.description, d == null || (a = d.classNames) == null ? void 0 : a.description)
    }, typeof d.description == "function" ? d.description() : d.description) : null), _.isValidElement(d.cancel) ? d.cancel : d.cancel && Vi(d.cancel) ? _.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: d.cancelButtonStyle || E,
        onClick: B => {
            Vi(d.cancel) && or && (d.cancel.onClick == null || d.cancel.onClick.call(d.cancel, B),
            ln())
        }
        ,
        className: Lt(H == null ? void 0 : H.cancelButton, d == null || (l = d.classNames) == null ? void 0 : l.cancelButton)
    }, d.cancel.label) : null, _.isValidElement(d.action) ? d.action : d.action && Vi(d.action) ? _.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: d.actionButtonStyle || F,
        onClick: B => {
            Vi(d.action) && (d.action.onClick == null || d.action.onClick.call(d.action, B),
            !B.defaultPrevented && ln())
        }
        ,
        className: Lt(H == null ? void 0 : H.actionButton, d == null || (u = d.classNames) == null ? void 0 : u.actionButton)
    }, d.action.label) : null)
}
;
function eh() {
    if (typeof window > "u" || typeof document > "u")
        return "ltr";
    const e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
function Ak(e, t) {
    const n = {};
    return [e, t].forEach( (r, s) => {
        const i = s === 1
          , o = i ? "--mobile-offset" : "--offset"
          , a = i ? Nk : Ck;
        function l(u) {
            ["top", "right", "bottom", "left"].forEach(f => {
                n[`${o}-${f}`] = typeof u == "number" ? `${u}px` : u
            }
            )
        }
        typeof r == "number" || typeof r == "string" ? l(r) : typeof r == "object" ? ["top", "right", "bottom", "left"].forEach(u => {
            r[u] === void 0 ? n[`${o}-${u}`] = a : n[`${o}-${u}`] = typeof r[u] == "number" ? `${r[u]}px` : r[u]
        }
        ) : l(a)
    }
    ),
    n
}
const Dk = _.forwardRef(function(t, n) {
    const {id: r, invert: s, position: i="bottom-right", hotkey: o=["altKey", "KeyT"], expand: a, closeButton: l, className: u, offset: f, mobileOffset: d, theme: h="light", richColors: y, duration: x, style: g, visibleToasts: k=Sk, toastOptions: p, dir: m=eh(), gap: v=jk, icons: w, containerAriaLabel: S="Notifications"} = t
      , [N,j] = _.useState([])
      , E = _.useMemo( () => r ? N.filter(O => O.toasterId === r) : N.filter(O => !O.toasterId), [N, r])
      , F = _.useMemo( () => Array.from(new Set([i].concat(E.filter(O => O.position).map(O => O.position)))), [E, i])
      , [M,G] = _.useState([])
      , [be,fe] = _.useState(!1)
      , [he,dt] = _.useState(!1)
      , [H,z] = _.useState(h !== "system" ? h : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      , P = _.useRef(null)
      , L = o.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , R = _.useRef(null)
      , W = _.useRef(!1)
      , J = _.useCallback(O => {
        j($ => {
            var K;
            return (K = $.find(re => re.id === O.id)) != null && K.delete || qe.dismiss(O.id),
            $.filter( ({id: re}) => re !== O.id)
        }
        )
    }
    , []);
    return _.useEffect( () => qe.subscribe(O => {
        if (O.dismiss) {
            requestAnimationFrame( () => {
                j($ => $.map(K => K.id === O.id ? {
                    ...K,
                    delete: !0
                } : K))
            }
            );
            return
        }
        setTimeout( () => {
            t1.flushSync( () => {
                j($ => {
                    const K = $.findIndex(re => re.id === O.id);
                    return K !== -1 ? [...$.slice(0, K), {
                        ...$[K],
                        ...O
                    }, ...$.slice(K + 1)] : [O, ...$]
                }
                )
            }
            )
        }
        )
    }
    ), [N]),
    _.useEffect( () => {
        if (h !== "system") {
            z(h);
            return
        }
        if (h === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? z("dark") : z("light")),
        typeof window > "u")
            return;
        const O = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            O.addEventListener("change", ({matches: $}) => {
                z($ ? "dark" : "light")
            }
            )
        } catch {
            O.addListener( ({matches: K}) => {
                try {
                    z(K ? "dark" : "light")
                } catch (re) {
                    console.error(re)
                }
            }
            )
        }
    }
    , [h]),
    _.useEffect( () => {
        N.length <= 1 && fe(!1)
    }
    , [N]),
    _.useEffect( () => {
        const O = $ => {
            var K;
            if (o.every(V => $[V] || $.code === V)) {
                var pe;
                fe(!0),
                (pe = P.current) == null || pe.focus()
            }
            $.code === "Escape" && (document.activeElement === P.current || (K = P.current) != null && K.contains(document.activeElement)) && fe(!1)
        }
        ;
        return document.addEventListener("keydown", O),
        () => document.removeEventListener("keydown", O)
    }
    , [o]),
    _.useEffect( () => {
        if (P.current)
            return () => {
                R.current && (R.current.focus({
                    preventScroll: !0
                }),
                R.current = null,
                W.current = !1)
            }
    }
    , [P.current]),
    _.createElement("section", {
        ref: n,
        "aria-label": `${S} ${L}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, F.map( (O, $) => {
        var K;
        const [re,pe] = O.split("-");
        return E.length ? _.createElement("ol", {
            key: O,
            dir: m === "auto" ? eh() : m,
            tabIndex: -1,
            ref: P,
            className: u,
            "data-sonner-toaster": !0,
            "data-sonner-theme": H,
            "data-y-position": re,
            "data-x-position": pe,
            style: {
                "--front-toast-height": `${((K = M[0]) == null ? void 0 : K.height) || 0}px`,
                "--width": `${Ek}px`,
                "--gap": `${v}px`,
                ...g,
                ...Ak(f, d)
            },
            onBlur: V => {
                W.current && !V.currentTarget.contains(V.relatedTarget) && (W.current = !1,
                R.current && (R.current.focus({
                    preventScroll: !0
                }),
                R.current = null))
            }
            ,
            onFocus: V => {
                V.target instanceof HTMLElement && V.target.dataset.dismissible === "false" || W.current || (W.current = !0,
                R.current = V.relatedTarget)
            }
            ,
            onMouseEnter: () => fe(!0),
            onMouseMove: () => fe(!0),
            onMouseLeave: () => {
                he || fe(!1)
            }
            ,
            onDragEnd: () => fe(!1),
            onPointerDown: V => {
                V.target instanceof HTMLElement && V.target.dataset.dismissible === "false" || dt(!0)
            }
            ,
            onPointerUp: () => dt(!1)
        }, E.filter(V => !V.position && $ === 0 || V.position === O).map( (V, et) => {
            var Ut, $t;
            return _.createElement(Rk, {
                key: V.id,
                icons: w,
                index: et,
                toast: V,
                defaultRichColors: y,
                duration: (Ut = p == null ? void 0 : p.duration) != null ? Ut : x,
                className: p == null ? void 0 : p.className,
                descriptionClassName: p == null ? void 0 : p.descriptionClassName,
                invert: s,
                visibleToasts: k,
                closeButton: ($t = p == null ? void 0 : p.closeButton) != null ? $t : l,
                interacting: he,
                position: O,
                style: p == null ? void 0 : p.style,
                unstyled: p == null ? void 0 : p.unstyled,
                classNames: p == null ? void 0 : p.classNames,
                cancelButtonStyle: p == null ? void 0 : p.cancelButtonStyle,
                actionButtonStyle: p == null ? void 0 : p.actionButtonStyle,
                closeButtonAriaLabel: p == null ? void 0 : p.closeButtonAriaLabel,
                removeToast: J,
                toasts: E.filter(Ht => Ht.position == V.position),
                heights: M.filter(Ht => Ht.position == V.position),
                setHeights: G,
                expandByDefault: a,
                gap: v,
                expanded: be,
                swipeDirections: t.swipeDirections
            })
        }
        )) : null
    }
    ))
})
  , og = b.createContext(void 0);
function Mk({children: e}) {
    const [t,n] = b.useState( () => {
        const s = localStorage.getItem("theme");
        return s === "dark" || s === "light" ? s : "light"
    }
    );
    b.useEffect( () => {
        const s = window.document.documentElement;
        s.classList.remove("light", "dark"),
        s.classList.add(t),
        localStorage.setItem("theme", t)
    }
    , [t]);
    const r = () => {
        n(s => s === "light" ? "dark" : "light")
    }
    ;
    return c.jsx(og.Provider, {
        value: {
            theme: t,
            toggleTheme: r
        },
        children: e
    })
}
function Dc() {
    const e = b.useContext(og);
    if (e === void 0)
        throw new Error("useTheme must be used within a ThemeProvider");
    return e
}
function ag(e, t) {
    return function() {
        return e.apply(t, arguments)
    }
}
const {toString: Lk} = Object.prototype
  , {getPrototypeOf: sa} = Object
  , {iterator: ia, toStringTag: lg} = Symbol
  , oa = (e => t => {
    const n = Lk.call(t);
    return e[n] || (e[n] = n.slice(8, -1).toLowerCase())
}
)(Object.create(null))
  , Dt = e => (e = e.toLowerCase(),
t => oa(t) === e)
  , aa = e => t => typeof t === e
  , {isArray: Jr} = Array
  , zr = aa("undefined");
function ai(e) {
    return e !== null && !zr(e) && e.constructor !== null && !zr(e.constructor) && Ze(e.constructor.isBuffer) && e.constructor.isBuffer(e)
}
const ug = Dt("ArrayBuffer");
function Ok(e) {
    let t;
    return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && ug(e.buffer),
    t
}
const Vk = aa("string")
  , Ze = aa("function")
  , cg = aa("number")
  , li = e => e !== null && typeof e == "object"
  , Ik = e => e === !0 || e === !1
  , to = e => {
    if (oa(e) !== "object")
        return !1;
    const t = sa(e);
    return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(lg in e) && !(ia in e)
}
  , Fk = e => {
    if (!li(e) || ai(e))
        return !1;
    try {
        return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype
    } catch {
        return !1
    }
}
  , Bk = Dt("Date")
  , zk = Dt("File")
  , Uk = e => !!(e && typeof e.uri < "u")
  , $k = e => e && typeof e.getParts < "u"
  , Hk = Dt("Blob")
  , Wk = Dt("FileList")
  , Kk = e => li(e) && Ze(e.pipe);
function qk() {
    return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}
}
const th = qk()
  , nh = typeof th.FormData < "u" ? th.FormData : void 0
  , Yk = e => {
    if (!e)
        return !1;
    if (nh && e instanceof nh)
        return !0;
    const t = sa(e);
    if (!t || t === Object.prototype || !Ze(e.append))
        return !1;
    const n = oa(e);
    return n === "formdata" || n === "object" && Ze(e.toString) && e.toString() === "[object FormData]"
}
  , Gk = Dt("URLSearchParams")
  , [Xk,Qk,Jk,Zk] = ["ReadableStream", "Request", "Response", "Headers"].map(Dt)
  , eb = e => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function ui(e, t, {allOwnKeys: n=!1}={}) {
    if (e === null || typeof e > "u")
        return;
    let r, s;
    if (typeof e != "object" && (e = [e]),
    Jr(e))
        for (r = 0,
        s = e.length; r < s; r++)
            t.call(null, e[r], r, e);
    else {
        if (ai(e))
            return;
        const i = n ? Object.getOwnPropertyNames(e) : Object.keys(e)
          , o = i.length;
        let a;
        for (r = 0; r < o; r++)
            a = i[r],
            t.call(null, e[a], a, e)
    }
}
function dg(e, t) {
    if (ai(e))
        return null;
    t = t.toLowerCase();
    const n = Object.keys(e);
    let r = n.length, s;
    for (; r-- > 0; )
        if (s = n[r],
        t === s.toLowerCase())
            return s;
    return null
}
const Wn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global
  , fg = e => !zr(e) && e !== Wn;
function du(...e) {
    const {caseless: t, skipUndefined: n} = fg(this) && this || {}
      , r = {}
      , s = (i, o) => {
        if (o === "__proto__" || o === "constructor" || o === "prototype")
            return;
        const a = t && dg(r, o) || o
          , l = fu(r, a) ? r[a] : void 0;
        to(l) && to(i) ? r[a] = du(l, i) : to(i) ? r[a] = du({}, i) : Jr(i) ? r[a] = i.slice() : (!n || !zr(i)) && (r[a] = i)
    }
    ;
    for (let i = 0, o = e.length; i < o; i++)
        e[i] && ui(e[i], s);
    return r
}
const tb = (e, t, n, {allOwnKeys: r}={}) => (ui(t, (s, i) => {
    n && Ze(s) ? Object.defineProperty(e, i, {
        __proto__: null,
        value: ag(s, n),
        writable: !0,
        enumerable: !0,
        configurable: !0
    }) : Object.defineProperty(e, i, {
        __proto__: null,
        value: s,
        writable: !0,
        enumerable: !0,
        configurable: !0
    })
}
, {
    allOwnKeys: r
}),
e)
  , nb = e => (e.charCodeAt(0) === 65279 && (e = e.slice(1)),
e)
  , rb = (e, t, n, r) => {
    e.prototype = Object.create(t.prototype, r),
    Object.defineProperty(e.prototype, "constructor", {
        __proto__: null,
        value: e,
        writable: !0,
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(e, "super", {
        __proto__: null,
        value: t.prototype
    }),
    n && Object.assign(e.prototype, n)
}
  , sb = (e, t, n, r) => {
    let s, i, o;
    const a = {};
    if (t = t || {},
    e == null)
        return t;
    do {
        for (s = Object.getOwnPropertyNames(e),
        i = s.length; i-- > 0; )
            o = s[i],
            (!r || r(o, e, t)) && !a[o] && (t[o] = e[o],
            a[o] = !0);
        e = n !== !1 && sa(e)
    } while (e && (!n || n(e, t)) && e !== Object.prototype);
    return t
}
  , ib = (e, t, n) => {
    e = String(e),
    (n === void 0 || n > e.length) && (n = e.length),
    n -= t.length;
    const r = e.indexOf(t, n);
    return r !== -1 && r === n
}
  , ob = e => {
    if (!e)
        return null;
    if (Jr(e))
        return e;
    let t = e.length;
    if (!cg(t))
        return null;
    const n = new Array(t);
    for (; t-- > 0; )
        n[t] = e[t];
    return n
}
  , ab = (e => t => e && t instanceof e)(typeof Uint8Array < "u" && sa(Uint8Array))
  , lb = (e, t) => {
    const r = (e && e[ia]).call(e);
    let s;
    for (; (s = r.next()) && !s.done; ) {
        const i = s.value;
        t.call(e, i[0], i[1])
    }
}
  , ub = (e, t) => {
    let n;
    const r = [];
    for (; (n = e.exec(t)) !== null; )
        r.push(n);
    return r
}
  , cb = Dt("HTMLFormElement")
  , db = e => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, s) {
    return r.toUpperCase() + s
})
  , fu = ( ({hasOwnProperty: e}) => (t, n) => e.call(t, n))(Object.prototype)
  , fb = Dt("RegExp")
  , hg = (e, t) => {
    const n = Object.getOwnPropertyDescriptors(e)
      , r = {};
    ui(n, (s, i) => {
        let o;
        (o = t(s, i, e)) !== !1 && (r[i] = o || s)
    }
    ),
    Object.defineProperties(e, r)
}
  , hb = e => {
    hg(e, (t, n) => {
        if (Ze(e) && ["arguments", "caller", "callee"].includes(n))
            return !1;
        const r = e[n];
        if (Ze(r)) {
            if (t.enumerable = !1,
            "writable"in t) {
                t.writable = !1;
                return
            }
            t.set || (t.set = () => {
                throw Error("Can not rewrite read-only method '" + n + "'")
            }
            )
        }
    }
    )
}
  , pb = (e, t) => {
    const n = {}
      , r = s => {
        s.forEach(i => {
            n[i] = !0
        }
        )
    }
    ;
    return Jr(e) ? r(e) : r(String(e).split(t)),
    n
}
  , mb = () => {}
  , gb = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function yb(e) {
    return !!(e && Ze(e.append) && e[lg] === "FormData" && e[ia])
}
const xb = e => {
    const t = new WeakSet
      , n = r => {
        if (li(r)) {
            if (t.has(r))
                return;
            if (ai(r))
                return r;
            if (!("toJSON"in r)) {
                t.add(r);
                const s = Jr(r) ? [] : {};
                return ui(r, (i, o) => {
                    const a = n(i);
                    !zr(a) && (s[o] = a)
                }
                ),
                t.delete(r),
                s
            }
        }
        return r
    }
    ;
    return n(e)
}
  , vb = Dt("AsyncFunction")
  , wb = e => e && (li(e) || Ze(e)) && Ze(e.then) && Ze(e.catch)
  , pg = ( (e, t) => e ? setImmediate : t ? ( (n, r) => (Wn.addEventListener("message", ({source: s, data: i}) => {
    s === Wn && i === n && r.length && r.shift()()
}
, !1),
s => {
    r.push(s),
    Wn.postMessage(n, "*")
}
))(`axios@${Math.random()}`, []) : n => setTimeout(n))(typeof setImmediate == "function", Ze(Wn.postMessage))
  , kb = typeof queueMicrotask < "u" ? queueMicrotask.bind(Wn) : typeof process < "u" && process.nextTick || pg
  , bb = e => e != null && Ze(e[ia])
  , C = {
    isArray: Jr,
    isArrayBuffer: ug,
    isBuffer: ai,
    isFormData: Yk,
    isArrayBufferView: Ok,
    isString: Vk,
    isNumber: cg,
    isBoolean: Ik,
    isObject: li,
    isPlainObject: to,
    isEmptyObject: Fk,
    isReadableStream: Xk,
    isRequest: Qk,
    isResponse: Jk,
    isHeaders: Zk,
    isUndefined: zr,
    isDate: Bk,
    isFile: zk,
    isReactNativeBlob: Uk,
    isReactNative: $k,
    isBlob: Hk,
    isRegExp: fb,
    isFunction: Ze,
    isStream: Kk,
    isURLSearchParams: Gk,
    isTypedArray: ab,
    isFileList: Wk,
    forEach: ui,
    merge: du,
    extend: tb,
    trim: eb,
    stripBOM: nb,
    inherits: rb,
    toFlatObject: sb,
    kindOf: oa,
    kindOfTest: Dt,
    endsWith: ib,
    toArray: ob,
    forEachEntry: lb,
    matchAll: ub,
    isHTMLForm: cb,
    hasOwnProperty: fu,
    hasOwnProp: fu,
    reduceDescriptors: hg,
    freezeMethods: hb,
    toObjectSet: pb,
    toCamelCase: db,
    noop: mb,
    toFiniteNumber: gb,
    findKey: dg,
    global: Wn,
    isContextDefined: fg,
    isSpecCompliantForm: yb,
    toJSONObject: xb,
    isAsyncFn: vb,
    isThenable: wb,
    setImmediate: pg,
    asap: kb,
    isIterable: bb
}
  , Sb = C.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"])
  , Cb = e => {
    const t = {};
    let n, r, s;
    return e && e.split(`
`).forEach(function(o) {
        s = o.indexOf(":"),
        n = o.substring(0, s).trim().toLowerCase(),
        r = o.substring(s + 1).trim(),
        !(!n || t[n] && Sb[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r)
    }),
    t
}
;
function Nb(e) {
    let t = 0
      , n = e.length;
    for (; t < n; ) {
        const r = e.charCodeAt(t);
        if (r !== 9 && r !== 32)
            break;
        t += 1
    }
    for (; n > t; ) {
        const r = e.charCodeAt(n - 1);
        if (r !== 9 && r !== 32)
            break;
        n -= 1
    }
    return t === 0 && n === e.length ? e : e.slice(t, n)
}
const Eb = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g")
  , jb = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");
function Mc(e, t) {
    return C.isArray(e) ? e.map(n => Mc(n, t)) : Nb(String(e).replace(t, ""))
}
const Tb = e => Mc(e, Eb)
  , Pb = e => Mc(e, jb);
function mg(e) {
    const t = Object.create(null);
    return C.forEach(e.toJSON(), (n, r) => {
        t[r] = Pb(n)
    }
    ),
    t
}
const rh = Symbol("internals");
function cs(e) {
    return e && String(e).trim().toLowerCase()
}
function no(e) {
    return e === !1 || e == null ? e : C.isArray(e) ? e.map(no) : Tb(String(e))
}
function _b(e) {
    const t = Object.create(null)
      , n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let r;
    for (; r = n.exec(e); )
        t[r[1]] = r[2];
    return t
}
const Rb = e => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Qa(e, t, n, r, s) {
    if (C.isFunction(r))
        return r.call(this, t, n);
    if (s && (t = n),
    !!C.isString(t)) {
        if (C.isString(r))
            return t.indexOf(r) !== -1;
        if (C.isRegExp(r))
            return r.test(t)
    }
}
function Ab(e) {
    return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r)
}
function Db(e, t) {
    const n = C.toCamelCase(" " + t);
    ["get", "set", "has"].forEach(r => {
        Object.defineProperty(e, r + n, {
            __proto__: null,
            value: function(s, i, o) {
                return this[r].call(this, t, s, i, o)
            },
            configurable: !0
        })
    }
    )
}
let $e = class {
    constructor(t) {
        t && this.set(t)
    }
    set(t, n, r) {
        const s = this;
        function i(a, l, u) {
            const f = cs(l);
            if (!f)
                throw new Error("header name must be a non-empty string");
            const d = C.findKey(s, f);
            (!d || s[d] === void 0 || u === !0 || u === void 0 && s[d] !== !1) && (s[d || l] = no(a))
        }
        const o = (a, l) => C.forEach(a, (u, f) => i(u, f, l));
        if (C.isPlainObject(t) || t instanceof this.constructor)
            o(t, n);
        else if (C.isString(t) && (t = t.trim()) && !Rb(t))
            o(Cb(t), n);
        else if (C.isObject(t) && C.isIterable(t)) {
            let a = {}, l, u;
            for (const f of t) {
                if (!C.isArray(f))
                    throw TypeError("Object iterator must return a key-value pair");
                a[u = f[0]] = (l = a[u]) ? C.isArray(l) ? [...l, f[1]] : [l, f[1]] : f[1]
            }
            o(a, n)
        } else
            t != null && i(n, t, r);
        return this
    }
    get(t, n) {
        if (t = cs(t),
        t) {
            const r = C.findKey(this, t);
            if (r) {
                const s = this[r];
                if (!n)
                    return s;
                if (n === !0)
                    return _b(s);
                if (C.isFunction(n))
                    return n.call(this, s, r);
                if (C.isRegExp(n))
                    return n.exec(s);
                throw new TypeError("parser must be boolean|regexp|function")
            }
        }
    }
    has(t, n) {
        if (t = cs(t),
        t) {
            const r = C.findKey(this, t);
            return !!(r && this[r] !== void 0 && (!n || Qa(this, this[r], r, n)))
        }
        return !1
    }
    delete(t, n) {
        const r = this;
        let s = !1;
        function i(o) {
            if (o = cs(o),
            o) {
                const a = C.findKey(r, o);
                a && (!n || Qa(r, r[a], a, n)) && (delete r[a],
                s = !0)
            }
        }
        return C.isArray(t) ? t.forEach(i) : i(t),
        s
    }
    clear(t) {
        const n = Object.keys(this);
        let r = n.length
          , s = !1;
        for (; r--; ) {
            const i = n[r];
            (!t || Qa(this, this[i], i, t, !0)) && (delete this[i],
            s = !0)
        }
        return s
    }
    normalize(t) {
        const n = this
          , r = {};
        return C.forEach(this, (s, i) => {
            const o = C.findKey(r, i);
            if (o) {
                n[o] = no(s),
                delete n[i];
                return
            }
            const a = t ? Ab(i) : String(i).trim();
            a !== i && delete n[i],
            n[a] = no(s),
            r[a] = !0
        }
        ),
        this
    }
    concat(...t) {
        return this.constructor.concat(this, ...t)
    }
    toJSON(t) {
        const n = Object.create(null);
        return C.forEach(this, (r, s) => {
            r != null && r !== !1 && (n[s] = t && C.isArray(r) ? r.join(", ") : r)
        }
        ),
        n
    }
    [Symbol.iterator]() {
        return Object.entries(this.toJSON())[Symbol.iterator]()
    }
    toString() {
        return Object.entries(this.toJSON()).map( ([t,n]) => t + ": " + n).join(`
`)
    }
    getSetCookie() {
        return this.get("set-cookie") || []
    }
    get[Symbol.toStringTag]() {
        return "AxiosHeaders"
    }
    static from(t) {
        return t instanceof this ? t : new this(t)
    }
    static concat(t, ...n) {
        const r = new this(t);
        return n.forEach(s => r.set(s)),
        r
    }
    static accessor(t) {
        const r = (this[rh] = this[rh] = {
            accessors: {}
        }).accessors
          , s = this.prototype;
        function i(o) {
            const a = cs(o);
            r[a] || (Db(s, o),
            r[a] = !0)
        }
        return C.isArray(t) ? t.forEach(i) : i(t),
        this
    }
}
;
$e.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
C.reduceDescriptors($e.prototype, ({value: e}, t) => {
    let n = t[0].toUpperCase() + t.slice(1);
    return {
        get: () => e,
        set(r) {
            this[n] = r
        }
    }
}
);
C.freezeMethods($e);
const Mb = "[REDACTED ****]";
function Lb(e) {
    if (C.hasOwnProp(e, "toJSON"))
        return !0;
    let t = Object.getPrototypeOf(e);
    for (; t && t !== Object.prototype; ) {
        if (C.hasOwnProp(t, "toJSON"))
            return !0;
        t = Object.getPrototypeOf(t)
    }
    return !1
}
function Ob(e, t) {
    const n = new Set(t.map(i => String(i).toLowerCase()))
      , r = []
      , s = i => {
        if (i === null || typeof i != "object" || C.isBuffer(i))
            return i;
        if (r.indexOf(i) !== -1)
            return;
        i instanceof $e && (i = i.toJSON()),
        r.push(i);
        let o;
        if (C.isArray(i))
            o = [],
            i.forEach( (a, l) => {
                const u = s(a);
                C.isUndefined(u) || (o[l] = u)
            }
            );
        else {
            if (!C.isPlainObject(i) && Lb(i))
                return r.pop(),
                i;
            o = Object.create(null);
            for (const [a,l] of Object.entries(i)) {
                const u = n.has(a.toLowerCase()) ? Mb : s(l);
                C.isUndefined(u) || (o[a] = u)
            }
        }
        return r.pop(),
        o
    }
    ;
    return s(e)
}
let D = class gg extends Error {
    static from(t, n, r, s, i, o) {
        const a = new gg(t.message,n || t.code,r,s,i);
        return a.cause = t,
        a.name = t.name,
        t.status != null && a.status == null && (a.status = t.status),
        o && Object.assign(a, o),
        a
    }
    constructor(t, n, r, s, i) {
        super(t),
        Object.defineProperty(this, "message", {
            __proto__: null,
            value: t,
            enumerable: !0,
            writable: !0,
            configurable: !0
        }),
        this.name = "AxiosError",
        this.isAxiosError = !0,
        n && (this.code = n),
        r && (this.config = r),
        s && (this.request = s),
        i && (this.response = i,
        this.status = i.status)
    }
    toJSON() {
        const t = this.config
          , n = t && C.hasOwnProp(t, "redact") ? t.redact : void 0
          , r = C.isArray(n) && n.length > 0 ? Ob(t, n) : C.toJSONObject(t);
        return {
            message: this.message,
            name: this.name,
            description: this.description,
            number: this.number,
            fileName: this.fileName,
            lineNumber: this.lineNumber,
            columnNumber: this.columnNumber,
            stack: this.stack,
            config: r,
            code: this.code,
            status: this.status
        }
    }
}
;
D.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
D.ERR_BAD_OPTION = "ERR_BAD_OPTION";
D.ECONNABORTED = "ECONNABORTED";
D.ETIMEDOUT = "ETIMEDOUT";
D.ECONNREFUSED = "ECONNREFUSED";
D.ERR_NETWORK = "ERR_NETWORK";
D.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
D.ERR_DEPRECATED = "ERR_DEPRECATED";
D.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
D.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
D.ERR_CANCELED = "ERR_CANCELED";
D.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
D.ERR_INVALID_URL = "ERR_INVALID_URL";
D.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const Vb = null;
function hu(e) {
    return C.isPlainObject(e) || C.isArray(e)
}
function yg(e) {
    return C.endsWith(e, "[]") ? e.slice(0, -2) : e
}
function Ja(e, t, n) {
    return e ? e.concat(t).map(function(s, i) {
        return s = yg(s),
        !n && i ? "[" + s + "]" : s
    }).join(n ? "." : "") : t
}
function Ib(e) {
    return C.isArray(e) && !e.some(hu)
}
const Fb = C.toFlatObject(C, {}, null, function(t) {
    return /^is[A-Z]/.test(t)
});
function la(e, t, n) {
    if (!C.isObject(e))
        throw new TypeError("target must be an object");
    t = t || new FormData,
    n = C.toFlatObject(n, {
        metaTokens: !0,
        dots: !1,
        indexes: !1
    }, !1, function(k, p) {
        return !C.isUndefined(p[k])
    });
    const r = n.metaTokens
      , s = n.visitor || d
      , i = n.dots
      , o = n.indexes
      , a = n.Blob || typeof Blob < "u" && Blob
      , l = n.maxDepth === void 0 ? 100 : n.maxDepth
      , u = a && C.isSpecCompliantForm(t);
    if (!C.isFunction(s))
        throw new TypeError("visitor must be a function");
    function f(g) {
        if (g === null)
            return "";
        if (C.isDate(g))
            return g.toISOString();
        if (C.isBoolean(g))
            return g.toString();
        if (!u && C.isBlob(g))
            throw new D("Blob is not supported. Use a Buffer instead.");
        return C.isArrayBuffer(g) || C.isTypedArray(g) ? u && typeof Blob == "function" ? new Blob([g]) : Buffer.from(g) : g
    }
    function d(g, k, p) {
        let m = g;
        if (C.isReactNative(t) && C.isReactNativeBlob(g))
            return t.append(Ja(p, k, i), f(g)),
            !1;
        if (g && !p && typeof g == "object") {
            if (C.endsWith(k, "{}"))
                k = r ? k : k.slice(0, -2),
                g = JSON.stringify(g);
            else if (C.isArray(g) && Ib(g) || (C.isFileList(g) || C.endsWith(k, "[]")) && (m = C.toArray(g)))
                return k = yg(k),
                m.forEach(function(w, S) {
                    !(C.isUndefined(w) || w === null) && t.append(o === !0 ? Ja([k], S, i) : o === null ? k : k + "[]", f(w))
                }),
                !1
        }
        return hu(g) ? !0 : (t.append(Ja(p, k, i), f(g)),
        !1)
    }
    const h = []
      , y = Object.assign(Fb, {
        defaultVisitor: d,
        convertValue: f,
        isVisitable: hu
    });
    function x(g, k, p=0) {
        if (!C.isUndefined(g)) {
            if (p > l)
                throw new D("Object is too deeply nested (" + p + " levels). Max depth: " + l,D.ERR_FORM_DATA_DEPTH_EXCEEDED);
            if (h.indexOf(g) !== -1)
                throw Error("Circular reference detected in " + k.join("."));
            h.push(g),
            C.forEach(g, function(v, w) {
                (!(C.isUndefined(v) || v === null) && s.call(t, v, C.isString(w) ? w.trim() : w, k, y)) === !0 && x(v, k ? k.concat(w) : [w], p + 1)
            }),
            h.pop()
        }
    }
    if (!C.isObject(e))
        throw new TypeError("data must be an object");
    return x(e),
    t
}
function sh(e) {
    const t = {
        "!": "%21",
        "'": "%27",
        "(": "%28",
        ")": "%29",
        "~": "%7E",
        "%20": "+"
    };
    return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(r) {
        return t[r]
    })
}
function Lc(e, t) {
    this._pairs = [],
    e && la(e, this, t)
}
const xg = Lc.prototype;
xg.append = function(t, n) {
    this._pairs.push([t, n])
}
;
xg.toString = function(t) {
    const n = t ? function(r) {
        return t.call(this, r, sh)
    }
    : sh;
    return this._pairs.map(function(s) {
        return n(s[0]) + "=" + n(s[1])
    }, "").join("&")
}
;
function Bb(e) {
    return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+")
}
function vg(e, t, n) {
    if (!t)
        return e;
    const r = n && n.encode || Bb
      , s = C.isFunction(n) ? {
        serialize: n
    } : n
      , i = s && s.serialize;
    let o;
    if (i ? o = i(t, s) : o = C.isURLSearchParams(t) ? t.toString() : new Lc(t,s).toString(r),
    o) {
        const a = e.indexOf("#");
        a !== -1 && (e = e.slice(0, a)),
        e += (e.indexOf("?") === -1 ? "?" : "&") + o
    }
    return e
}
class ih {
    constructor() {
        this.handlers = []
    }
    use(t, n, r) {
        return this.handlers.push({
            fulfilled: t,
            rejected: n,
            synchronous: r ? r.synchronous : !1,
            runWhen: r ? r.runWhen : null
        }),
        this.handlers.length - 1
    }
    eject(t) {
        this.handlers[t] && (this.handlers[t] = null)
    }
    clear() {
        this.handlers && (this.handlers = [])
    }
    forEach(t) {
        C.forEach(this.handlers, function(r) {
            r !== null && t(r)
        })
    }
}
const Oc = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
    legacyInterceptorReqResOrdering: !0
}
  , zb = typeof URLSearchParams < "u" ? URLSearchParams : Lc
  , Ub = typeof FormData < "u" ? FormData : null
  , $b = typeof Blob < "u" ? Blob : null
  , Hb = {
    isBrowser: !0,
    classes: {
        URLSearchParams: zb,
        FormData: Ub,
        Blob: $b
    },
    protocols: ["http", "https", "file", "blob", "url", "data"]
}
  , Vc = typeof window < "u" && typeof document < "u"
  , pu = typeof navigator == "object" && navigator || void 0
  , Wb = Vc && (!pu || ["ReactNative", "NativeScript", "NS"].indexOf(pu.product) < 0)
  , Kb = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function"
  , qb = Vc && window.location.href || "http://localhost"
  , Yb = Object.freeze(Object.defineProperty({
    __proto__: null,
    hasBrowserEnv: Vc,
    hasStandardBrowserEnv: Wb,
    hasStandardBrowserWebWorkerEnv: Kb,
    navigator: pu,
    origin: qb
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Ie = {
    ...Yb,
    ...Hb
};
function Gb(e, t) {
    return la(e, new Ie.classes.URLSearchParams, {
        visitor: function(n, r, s, i) {
            return Ie.isNode && C.isBuffer(n) ? (this.append(r, n.toString("base64")),
            !1) : i.defaultVisitor.apply(this, arguments)
        },
        ...t
    })
}
function Xb(e) {
    return C.matchAll(/\w+|\[(\w*)]/g, e).map(t => t[0] === "[]" ? "" : t[1] || t[0])
}
function Qb(e) {
    const t = {}
      , n = Object.keys(e);
    let r;
    const s = n.length;
    let i;
    for (r = 0; r < s; r++)
        i = n[r],
        t[i] = e[i];
    return t
}
function wg(e) {
    function t(n, r, s, i) {
        let o = n[i++];
        if (o === "__proto__")
            return !0;
        const a = Number.isFinite(+o)
          , l = i >= n.length;
        return o = !o && C.isArray(s) ? s.length : o,
        l ? (C.hasOwnProp(s, o) ? s[o] = C.isArray(s[o]) ? s[o].concat(r) : [s[o], r] : s[o] = r,
        !a) : ((!C.hasOwnProp(s, o) || !C.isObject(s[o])) && (s[o] = []),
        t(n, r, s[o], i) && C.isArray(s[o]) && (s[o] = Qb(s[o])),
        !a)
    }
    if (C.isFormData(e) && C.isFunction(e.entries)) {
        const n = {};
        return C.forEachEntry(e, (r, s) => {
            t(Xb(r), s, n, 0)
        }
        ),
        n
    }
    return null
}
const cr = (e, t) => e != null && C.hasOwnProp(e, t) ? e[t] : void 0;
function Jb(e, t, n) {
    if (C.isString(e))
        try {
            return (t || JSON.parse)(e),
            C.trim(e)
        } catch (r) {
            if (r.name !== "SyntaxError")
                throw r
        }
    return (n || JSON.stringify)(e)
}
const ci = {
    transitional: Oc,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [function(t, n) {
        const r = n.getContentType() || ""
          , s = r.indexOf("application/json") > -1
          , i = C.isObject(t);
        if (i && C.isHTMLForm(t) && (t = new FormData(t)),
        C.isFormData(t))
            return s ? JSON.stringify(wg(t)) : t;
        if (C.isArrayBuffer(t) || C.isBuffer(t) || C.isStream(t) || C.isFile(t) || C.isBlob(t) || C.isReadableStream(t))
            return t;
        if (C.isArrayBufferView(t))
            return t.buffer;
        if (C.isURLSearchParams(t))
            return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1),
            t.toString();
        let a;
        if (i) {
            const l = cr(this, "formSerializer");
            if (r.indexOf("application/x-www-form-urlencoded") > -1)
                return Gb(t, l).toString();
            if ((a = C.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
                const u = cr(this, "env")
                  , f = u && u.FormData;
                return la(a ? {
                    "files[]": t
                } : t, f && new f, l)
            }
        }
        return i || s ? (n.setContentType("application/json", !1),
        Jb(t)) : t
    }
    ],
    transformResponse: [function(t) {
        const n = cr(this, "transitional") || ci.transitional
          , r = n && n.forcedJSONParsing
          , s = cr(this, "responseType")
          , i = s === "json";
        if (C.isResponse(t) || C.isReadableStream(t))
            return t;
        if (t && C.isString(t) && (r && !s || i)) {
            const a = !(n && n.silentJSONParsing) && i;
            try {
                return JSON.parse(t, cr(this, "parseReviver"))
            } catch (l) {
                if (a)
                    throw l.name === "SyntaxError" ? D.from(l, D.ERR_BAD_RESPONSE, this, null, cr(this, "response")) : l
            }
        }
        return t
    }
    ],
    timeout: 0,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
        FormData: Ie.classes.FormData,
        Blob: Ie.classes.Blob
    },
    validateStatus: function(t) {
        return t >= 200 && t < 300
    },
    headers: {
        common: {
            Accept: "application/json, text/plain, */*",
            "Content-Type": void 0
        }
    }
};
C.forEach(["delete", "get", "head", "post", "put", "patch", "query"], e => {
    ci.headers[e] = {}
}
);
function Za(e, t) {
    const n = this || ci
      , r = t || n
      , s = $e.from(r.headers);
    let i = r.data;
    return C.forEach(e, function(a) {
        i = a.call(n, i, s.normalize(), t ? t.status : void 0)
    }),
    s.normalize(),
    i
}
function kg(e) {
    return !!(e && e.__CANCEL__)
}
let di = class extends D {
    constructor(t, n, r) {
        super(t ?? "canceled", D.ERR_CANCELED, n, r),
        this.name = "CanceledError",
        this.__CANCEL__ = !0
    }
}
;
function bg(e, t, n) {
    const r = n.config.validateStatus;
    !n.status || !r || r(n.status) ? e(n) : t(new D("Request failed with status code " + n.status,n.status >= 400 && n.status < 500 ? D.ERR_BAD_REQUEST : D.ERR_BAD_RESPONSE,n.config,n.request,n))
}
function Zb(e) {
    const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
    return t && t[1] || ""
}
function e2(e, t) {
    e = e || 10;
    const n = new Array(e)
      , r = new Array(e);
    let s = 0, i = 0, o;
    return t = t !== void 0 ? t : 1e3,
    function(l) {
        const u = Date.now()
          , f = r[i];
        o || (o = u),
        n[s] = l,
        r[s] = u;
        let d = i
          , h = 0;
        for (; d !== s; )
            h += n[d++],
            d = d % e;
        if (s = (s + 1) % e,
        s === i && (i = (i + 1) % e),
        u - o < t)
            return;
        const y = f && u - f;
        return y ? Math.round(h * 1e3 / y) : void 0
    }
}
function t2(e, t) {
    let n = 0, r = 1e3 / t, s, i;
    const o = (u, f=Date.now()) => {
        n = f,
        s = null,
        i && (clearTimeout(i),
        i = null),
        e(...u)
    }
    ;
    return [ (...u) => {
        const f = Date.now()
          , d = f - n;
        d >= r ? o(u, f) : (s = u,
        i || (i = setTimeout( () => {
            i = null,
            o(s)
        }
        , r - d)))
    }
    , () => s && o(s)]
}
const Do = (e, t, n=3) => {
    let r = 0;
    const s = e2(50, 250);
    return t2(i => {
        if (!i || typeof i.loaded != "number")
            return;
        const o = i.loaded
          , a = i.lengthComputable ? i.total : void 0
          , l = a != null ? Math.min(o, a) : o
          , u = Math.max(0, l - r)
          , f = s(u);
        r = Math.max(r, l);
        const d = {
            loaded: l,
            total: a,
            progress: a ? l / a : void 0,
            bytes: u,
            rate: f || void 0,
            estimated: f && a ? (a - l) / f : void 0,
            event: i,
            lengthComputable: a != null,
            [t ? "download" : "upload"]: !0
        };
        e(d)
    }
    , n)
}
  , oh = (e, t) => {
    const n = e != null;
    return [r => t[0]({
        lengthComputable: n,
        total: e,
        loaded: r
    }), t[1]]
}
  , ah = e => (...t) => C.asap( () => e(...t))
  , n2 = Ie.hasStandardBrowserEnv ? ( (e, t) => n => (n = new URL(n,Ie.origin),
e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(new URL(Ie.origin), Ie.navigator && /(msie|trident)/i.test(Ie.navigator.userAgent)) : () => !0
  , r2 = Ie.hasStandardBrowserEnv ? {
    write(e, t, n, r, s, i, o) {
        if (typeof document > "u")
            return;
        const a = [`${e}=${encodeURIComponent(t)}`];
        C.isNumber(n) && a.push(`expires=${new Date(n).toUTCString()}`),
        C.isString(r) && a.push(`path=${r}`),
        C.isString(s) && a.push(`domain=${s}`),
        i === !0 && a.push("secure"),
        C.isString(o) && a.push(`SameSite=${o}`),
        document.cookie = a.join("; ")
    },
    read(e) {
        if (typeof document > "u")
            return null;
        const t = document.cookie.split(";");
        for (let n = 0; n < t.length; n++) {
            const r = t[n].replace(/^\s+/, "")
              , s = r.indexOf("=");
            if (s !== -1 && r.slice(0, s) === e)
                return decodeURIComponent(r.slice(s + 1))
        }
        return null
    },
    remove(e) {
        this.write(e, "", Date.now() - 864e5, "/")
    }
} : {
    write() {},
    read() {
        return null
    },
    remove() {}
};
function s2(e) {
    return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)
}
function i2(e, t) {
    return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e
}
function Sg(e, t, n) {
    let r = !s2(t);
    return e && (r || n === !1) ? i2(e, t) : t
}
const lh = e => e instanceof $e ? {
    ...e
} : e;
function nr(e, t) {
    t = t || {};
    const n = Object.create(null);
    Object.defineProperty(n, "hasOwnProperty", {
        __proto__: null,
        value: Object.prototype.hasOwnProperty,
        enumerable: !1,
        writable: !0,
        configurable: !0
    });
    function r(u, f, d, h) {
        return C.isPlainObject(u) && C.isPlainObject(f) ? C.merge.call({
            caseless: h
        }, u, f) : C.isPlainObject(f) ? C.merge({}, f) : C.isArray(f) ? f.slice() : f
    }
    function s(u, f, d, h) {
        if (C.isUndefined(f)) {
            if (!C.isUndefined(u))
                return r(void 0, u, d, h)
        } else
            return r(u, f, d, h)
    }
    function i(u, f) {
        if (!C.isUndefined(f))
            return r(void 0, f)
    }
    function o(u, f) {
        if (C.isUndefined(f)) {
            if (!C.isUndefined(u))
                return r(void 0, u)
        } else
            return r(void 0, f)
    }
    function a(u, f, d) {
        if (C.hasOwnProp(t, d))
            return r(u, f);
        if (C.hasOwnProp(e, d))
            return r(void 0, u)
    }
    const l = {
        url: i,
        method: i,
        data: i,
        baseURL: o,
        transformRequest: o,
        transformResponse: o,
        paramsSerializer: o,
        timeout: o,
        timeoutMessage: o,
        withCredentials: o,
        withXSRFToken: o,
        adapter: o,
        responseType: o,
        xsrfCookieName: o,
        xsrfHeaderName: o,
        onUploadProgress: o,
        onDownloadProgress: o,
        decompress: o,
        maxContentLength: o,
        maxBodyLength: o,
        beforeRedirect: o,
        transport: o,
        httpAgent: o,
        httpsAgent: o,
        cancelToken: o,
        socketPath: o,
        allowedSocketPaths: o,
        responseEncoding: o,
        validateStatus: a,
        headers: (u, f, d) => s(lh(u), lh(f), d, !0)
    };
    return C.forEach(Object.keys({
        ...e,
        ...t
    }), function(f) {
        if (f === "__proto__" || f === "constructor" || f === "prototype")
            return;
        const d = C.hasOwnProp(l, f) ? l[f] : s
          , h = C.hasOwnProp(e, f) ? e[f] : void 0
          , y = C.hasOwnProp(t, f) ? t[f] : void 0
          , x = d(h, y, f);
        C.isUndefined(x) && d !== a || (n[f] = x)
    }),
    n
}
const o2 = ["content-type", "content-length"];
function a2(e, t, n) {
    if (n !== "content-only") {
        e.set(t);
        return
    }
    Object.entries(t).forEach( ([r,s]) => {
        o2.includes(r.toLowerCase()) && e.set(r, s)
    }
    )
}
const l2 = e => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (t, n) => String.fromCharCode(parseInt(n, 16)))
  , Cg = e => {
    const t = nr({}, e)
      , n = h => C.hasOwnProp(t, h) ? t[h] : void 0
      , r = n("data");
    let s = n("withXSRFToken");
    const i = n("xsrfHeaderName")
      , o = n("xsrfCookieName");
    let a = n("headers");
    const l = n("auth")
      , u = n("baseURL")
      , f = n("allowAbsoluteUrls")
      , d = n("url");
    if (t.headers = a = $e.from(a),
    t.url = vg(Sg(u, d, f), e.params, e.paramsSerializer),
    l && a.set("Authorization", "Basic " + btoa((l.username || "") + ":" + (l.password ? l2(l.password) : ""))),
    C.isFormData(r) && (Ie.hasStandardBrowserEnv || Ie.hasStandardBrowserWebWorkerEnv ? a.setContentType(void 0) : C.isFunction(r.getHeaders) && a2(a, r.getHeaders(), n("formDataHeaderPolicy"))),
    Ie.hasStandardBrowserEnv && (C.isFunction(s) && (s = s(t)),
    s === !0 || s == null && n2(t.url))) {
        const y = i && o && r2.read(o);
        y && a.set(i, y)
    }
    return t
}
  , u2 = typeof XMLHttpRequest < "u"
  , c2 = u2 && function(e) {
    return new Promise(function(n, r) {
        const s = Cg(e);
        let i = s.data;
        const o = $e.from(s.headers).normalize();
        let {responseType: a, onUploadProgress: l, onDownloadProgress: u} = s, f, d, h, y, x;
        function g() {
            y && y(),
            x && x(),
            s.cancelToken && s.cancelToken.unsubscribe(f),
            s.signal && s.signal.removeEventListener("abort", f)
        }
        let k = new XMLHttpRequest;
        k.open(s.method.toUpperCase(), s.url, !0),
        k.timeout = s.timeout;
        function p() {
            if (!k)
                return;
            const v = $e.from("getAllResponseHeaders"in k && k.getAllResponseHeaders())
              , S = {
                data: !a || a === "text" || a === "json" ? k.responseText : k.response,
                status: k.status,
                statusText: k.statusText,
                headers: v,
                config: e,
                request: k
            };
            bg(function(j) {
                n(j),
                g()
            }, function(j) {
                r(j),
                g()
            }, S),
            k = null
        }
        "onloadend"in k ? k.onloadend = p : k.onreadystatechange = function() {
            !k || k.readyState !== 4 || k.status === 0 && !(k.responseURL && k.responseURL.startsWith("file:")) || setTimeout(p)
        }
        ,
        k.onabort = function() {
            k && (r(new D("Request aborted",D.ECONNABORTED,e,k)),
            g(),
            k = null)
        }
        ,
        k.onerror = function(w) {
            const S = w && w.message ? w.message : "Network Error"
              , N = new D(S,D.ERR_NETWORK,e,k);
            N.event = w || null,
            r(N),
            g(),
            k = null
        }
        ,
        k.ontimeout = function() {
            let w = s.timeout ? "timeout of " + s.timeout + "ms exceeded" : "timeout exceeded";
            const S = s.transitional || Oc;
            s.timeoutErrorMessage && (w = s.timeoutErrorMessage),
            r(new D(w,S.clarifyTimeoutError ? D.ETIMEDOUT : D.ECONNABORTED,e,k)),
            g(),
            k = null
        }
        ,
        i === void 0 && o.setContentType(null),
        "setRequestHeader"in k && C.forEach(mg(o), function(w, S) {
            k.setRequestHeader(S, w)
        }),
        C.isUndefined(s.withCredentials) || (k.withCredentials = !!s.withCredentials),
        a && a !== "json" && (k.responseType = s.responseType),
        u && ([h,x] = Do(u, !0),
        k.addEventListener("progress", h)),
        l && k.upload && ([d,y] = Do(l),
        k.upload.addEventListener("progress", d),
        k.upload.addEventListener("loadend", y)),
        (s.cancelToken || s.signal) && (f = v => {
            k && (r(!v || v.type ? new di(null,e,k) : v),
            k.abort(),
            g(),
            k = null)
        }
        ,
        s.cancelToken && s.cancelToken.subscribe(f),
        s.signal && (s.signal.aborted ? f() : s.signal.addEventListener("abort", f)));
        const m = Zb(s.url);
        if (m && !Ie.protocols.includes(m)) {
            r(new D("Unsupported protocol " + m + ":",D.ERR_BAD_REQUEST,e));
            return
        }
        k.send(i || null)
    }
    )
}
  , d2 = (e, t) => {
    if (e = e ? e.filter(Boolean) : [],
    !t && !e.length)
        return;
    const n = new AbortController;
    let r = !1;
    const s = function(l) {
        if (!r) {
            r = !0,
            o();
            const u = l instanceof Error ? l : this.reason;
            n.abort(u instanceof D ? u : new di(u instanceof Error ? u.message : u))
        }
    };
    let i = t && setTimeout( () => {
        i = null,
        s(new D(`timeout of ${t}ms exceeded`,D.ETIMEDOUT))
    }
    , t);
    const o = () => {
        e && (i && clearTimeout(i),
        i = null,
        e.forEach(l => {
            l.unsubscribe ? l.unsubscribe(s) : l.removeEventListener("abort", s)
        }
        ),
        e = null)
    }
    ;
    e.forEach(l => l.addEventListener("abort", s));
    const {signal: a} = n;
    return a.unsubscribe = () => C.asap(o),
    a
}
  , f2 = function*(e, t) {
    let n = e.byteLength;
    if (n < t) {
        yield e;
        return
    }
    let r = 0, s;
    for (; r < n; )
        s = r + t,
        yield e.slice(r, s),
        r = s
}
  , h2 = async function*(e, t) {
    for await(const n of p2(e))
        yield*f2(n, t)
}
  , p2 = async function*(e) {
    if (e[Symbol.asyncIterator]) {
        yield*e;
        return
    }
    const t = e.getReader();
    try {
        for (; ; ) {
            const {done: n, value: r} = await t.read();
            if (n)
                break;
            yield r
        }
    } finally {
        await t.cancel()
    }
}
  , uh = (e, t, n, r) => {
    const s = h2(e, t);
    let i = 0, o, a = l => {
        o || (o = !0,
        r && r(l))
    }
    ;
    return new ReadableStream({
        async pull(l) {
            try {
                const {done: u, value: f} = await s.next();
                if (u) {
                    a(),
                    l.close();
                    return
                }
                let d = f.byteLength;
                if (n) {
                    let h = i += d;
                    n(h)
                }
                l.enqueue(new Uint8Array(f))
            } catch (u) {
                throw a(u),
                u
            }
        },
        cancel(l) {
            return a(l),
            s.return()
        }
    },{
        highWaterMark: 2
    })
}
;
function m2(e) {
    if (!e || typeof e != "string" || !e.startsWith("data:"))
        return 0;
    const t = e.indexOf(",");
    if (t < 0)
        return 0;
    const n = e.slice(5, t)
      , r = e.slice(t + 1);
    if (/;base64/i.test(n)) {
        let o = r.length;
        const a = r.length;
        for (let y = 0; y < a; y++)
            if (r.charCodeAt(y) === 37 && y + 2 < a) {
                const x = r.charCodeAt(y + 1)
                  , g = r.charCodeAt(y + 2);
                (x >= 48 && x <= 57 || x >= 65 && x <= 70 || x >= 97 && x <= 102) && (g >= 48 && g <= 57 || g >= 65 && g <= 70 || g >= 97 && g <= 102) && (o -= 2,
                y += 2)
            }
        let l = 0
          , u = a - 1;
        const f = y => y >= 2 && r.charCodeAt(y - 2) === 37 && r.charCodeAt(y - 1) === 51 && (r.charCodeAt(y) === 68 || r.charCodeAt(y) === 100);
        u >= 0 && (r.charCodeAt(u) === 61 ? (l++,
        u--) : f(u) && (l++,
        u -= 3)),
        l === 1 && u >= 0 && (r.charCodeAt(u) === 61 || f(u)) && l++;
        const h = Math.floor(o / 4) * 3 - (l || 0);
        return h > 0 ? h : 0
    }
    if (typeof Buffer < "u" && typeof Buffer.byteLength == "function")
        return Buffer.byteLength(r, "utf8");
    let i = 0;
    for (let o = 0, a = r.length; o < a; o++) {
        const l = r.charCodeAt(o);
        if (l < 128)
            i += 1;
        else if (l < 2048)
            i += 2;
        else if (l >= 55296 && l <= 56319 && o + 1 < a) {
            const u = r.charCodeAt(o + 1);
            u >= 56320 && u <= 57343 ? (i += 4,
            o++) : i += 3
        } else
            i += 3
    }
    return i
}
const Ic = "1.16.1"
  , ch = 64 * 1024
  , {isFunction: Ii} = C
  , dh = (e, ...t) => {
    try {
        return !!e(...t)
    } catch {
        return !1
    }
}
  , g2 = e => {
    const t = C.global !== void 0 && C.global !== null ? C.global : globalThis
      , {ReadableStream: n, TextEncoder: r} = t;
    e = C.merge.call({
        skipUndefined: !0
    }, {
        Request: t.Request,
        Response: t.Response
    }, e);
    const {fetch: s, Request: i, Response: o} = e
      , a = s ? Ii(s) : typeof fetch == "function"
      , l = Ii(i)
      , u = Ii(o);
    if (!a)
        return !1;
    const f = a && Ii(n)
      , d = a && (typeof r == "function" ? (p => m => p.encode(m))(new r) : async p => new Uint8Array(await new i(p).arrayBuffer()))
      , h = l && f && dh( () => {
        let p = !1;
        const m = new i(Ie.origin,{
            body: new n,
            method: "POST",
            get duplex() {
                return p = !0,
                "half"
            }
        })
          , v = m.headers.has("Content-Type");
        return m.body != null && m.body.cancel(),
        p && !v
    }
    )
      , y = u && f && dh( () => C.isReadableStream(new o("").body))
      , x = {
        stream: y && (p => p.body)
    };
    a && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach(p => {
        !x[p] && (x[p] = (m, v) => {
            let w = m && m[p];
            if (w)
                return w.call(m);
            throw new D(`Response type '${p}' is not supported`,D.ERR_NOT_SUPPORT,v)
        }
        )
    }
    );
    const g = async p => {
        if (p == null)
            return 0;
        if (C.isBlob(p))
            return p.size;
        if (C.isSpecCompliantForm(p))
            return (await new i(Ie.origin,{
                method: "POST",
                body: p
            }).arrayBuffer()).byteLength;
        if (C.isArrayBufferView(p) || C.isArrayBuffer(p))
            return p.byteLength;
        if (C.isURLSearchParams(p) && (p = p + ""),
        C.isString(p))
            return (await d(p)).byteLength
    }
      , k = async (p, m) => {
        const v = C.toFiniteNumber(p.getContentLength());
        return v ?? g(m)
    }
    ;
    return async p => {
        let {url: m, method: v, data: w, signal: S, cancelToken: N, timeout: j, onDownloadProgress: E, onUploadProgress: F, responseType: M, headers: G, withCredentials: be="same-origin", fetchOptions: fe, maxContentLength: he, maxBodyLength: dt} = Cg(p);
        const H = C.isNumber(he) && he > -1
          , z = C.isNumber(dt) && dt > -1;
        let P = s || fetch;
        M = M ? (M + "").toLowerCase() : "text";
        let L = d2([S, N && N.toAbortSignal()], j)
          , R = null;
        const W = L && L.unsubscribe && ( () => {
            L.unsubscribe()
        }
        );
        let J;
        try {
            if (H && typeof m == "string" && m.startsWith("data:") && m2(m) > he)
                throw new D("maxContentLength size of " + he + " exceeded",D.ERR_BAD_RESPONSE,p,R);
            if (z && v !== "get" && v !== "head") {
                const V = await k(G, w);
                if (typeof V == "number" && isFinite(V) && V > dt)
                    throw new D("Request body larger than maxBodyLength limit",D.ERR_BAD_REQUEST,p,R)
            }
            if (F && h && v !== "get" && v !== "head" && (J = await k(G, w)) !== 0) {
                let V = new i(m,{
                    method: "POST",
                    body: w,
                    duplex: "half"
                }), et;
                if (C.isFormData(w) && (et = V.headers.get("content-type")) && G.setContentType(et),
                V.body) {
                    const [Ut,$t] = oh(J, Do(ah(F)));
                    w = uh(V.body, ch, Ut, $t)
                }
            }
            C.isString(be) || (be = be ? "include" : "omit");
            const O = l && "credentials"in i.prototype;
            if (C.isFormData(w)) {
                const V = G.getContentType();
                V && /^multipart\/form-data/i.test(V) && !/boundary=/i.test(V) && G.delete("content-type")
            }
            G.set("User-Agent", "axios/" + Ic, !1);
            const $ = {
                ...fe,
                signal: L,
                method: v.toUpperCase(),
                headers: mg(G.normalize()),
                body: w,
                duplex: "half",
                credentials: O ? be : void 0
            };
            R = l && new i(m,$);
            let K = await (l ? P(R, fe) : P(m, $));
            if (H) {
                const V = C.toFiniteNumber(K.headers.get("content-length"));
                if (V != null && V > he)
                    throw new D("maxContentLength size of " + he + " exceeded",D.ERR_BAD_RESPONSE,p,R)
            }
            const re = y && (M === "stream" || M === "response");
            if (y && K.body && (E || H || re && W)) {
                const V = {};
                ["status", "statusText", "headers"].forEach(Wt => {
                    V[Wt] = K[Wt]
                }
                );
                const et = C.toFiniteNumber(K.headers.get("content-length"))
                  , [Ut,$t] = E && oh(et, Do(ah(E), !0)) || [];
                let Ht = 0;
                const ka = Wt => {
                    if (H && (Ht = Wt,
                    Ht > he))
                        throw new D("maxContentLength size of " + he + " exceeded",D.ERR_BAD_RESPONSE,p,R);
                    Ut && Ut(Wt)
                }
                ;
                K = new o(uh(K.body, ch, ka, () => {
                    $t && $t(),
                    W && W()
                }
                ),V)
            }
            M = M || "text";
            let pe = await x[C.findKey(x, M) || "text"](K, p);
            if (H && !y && !re) {
                let V;
                if (pe != null && (typeof pe.byteLength == "number" ? V = pe.byteLength : typeof pe.size == "number" ? V = pe.size : typeof pe == "string" && (V = typeof r == "function" ? new r().encode(pe).byteLength : pe.length)),
                typeof V == "number" && V > he)
                    throw new D("maxContentLength size of " + he + " exceeded",D.ERR_BAD_RESPONSE,p,R)
            }
            return !re && W && W(),
            await new Promise( (V, et) => {
                bg(V, et, {
                    data: pe,
                    headers: $e.from(K.headers),
                    status: K.status,
                    statusText: K.statusText,
                    config: p,
                    request: R
                })
            }
            )
        } catch (O) {
            if (W && W(),
            L && L.aborted && L.reason instanceof D) {
                const $ = L.reason;
                throw $.config = p,
                R && ($.request = R),
                O !== $ && ($.cause = O),
                $
            }
            throw O && O.name === "TypeError" && /Load failed|fetch/i.test(O.message) ? Object.assign(new D("Network Error",D.ERR_NETWORK,p,R,O && O.response), {
                cause: O.cause || O
            }) : D.from(O, O && O.code, p, R, O && O.response)
        }
    }
}
  , y2 = new Map
  , Ng = e => {
    let t = e && e.env || {};
    const {fetch: n, Request: r, Response: s} = t
      , i = [r, s, n];
    let o = i.length, a = o, l, u, f = y2;
    for (; a--; )
        l = i[a],
        u = f.get(l),
        u === void 0 && f.set(l, u = a ? new Map : g2(t)),
        f = u;
    return u
}
;
Ng();
const Fc = {
    http: Vb,
    xhr: c2,
    fetch: {
        get: Ng
    }
};
C.forEach(Fc, (e, t) => {
    if (e) {
        try {
            Object.defineProperty(e, "name", {
                __proto__: null,
                value: t
            })
        } catch {}
        Object.defineProperty(e, "adapterName", {
            __proto__: null,
            value: t
        })
    }
}
);
const fh = e => `- ${e}`
  , x2 = e => C.isFunction(e) || e === null || e === !1;
function v2(e, t) {
    e = C.isArray(e) ? e : [e];
    const {length: n} = e;
    let r, s;
    const i = {};
    for (let o = 0; o < n; o++) {
        r = e[o];
        let a;
        if (s = r,
        !x2(r) && (s = Fc[(a = String(r)).toLowerCase()],
        s === void 0))
            throw new D(`Unknown adapter '${a}'`);
        if (s && (C.isFunction(s) || (s = s.get(t))))
            break;
        i[a || "#" + o] = s
    }
    if (!s) {
        const o = Object.entries(i).map( ([l,u]) => `adapter ${l} ` + (u === !1 ? "is not supported by the environment" : "is not available in the build"));
        let a = n ? o.length > 1 ? `since :
` + o.map(fh).join(`
`) : " " + fh(o[0]) : "as no adapter specified";
        throw new D("There is no suitable adapter to dispatch the request " + a,"ERR_NOT_SUPPORT")
    }
    return s
}
const Eg = {
    getAdapter: v2,
    adapters: Fc
};
function el(e) {
    if (e.cancelToken && e.cancelToken.throwIfRequested(),
    e.signal && e.signal.aborted)
        throw new di(null,e)
}
function hh(e) {
    return el(e),
    e.headers = $e.from(e.headers),
    e.data = Za.call(e, e.transformRequest),
    ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1),
    Eg.getAdapter(e.adapter || ci.adapter, e)(e).then(function(r) {
        el(e),
        e.response = r;
        try {
            r.data = Za.call(e, e.transformResponse, r)
        } finally {
            delete e.response
        }
        return r.headers = $e.from(r.headers),
        r
    }, function(r) {
        if (!kg(r) && (el(e),
        r && r.response)) {
            e.response = r.response;
            try {
                r.response.data = Za.call(e, e.transformResponse, r.response)
            } finally {
                delete e.response
            }
            r.response.headers = $e.from(r.response.headers)
        }
        return Promise.reject(r)
    })
}
const ua = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach( (e, t) => {
    ua[e] = function(r) {
        return typeof r === e || "a" + (t < 1 ? "n " : " ") + e
    }
}
);
const ph = {};
ua.transitional = function(t, n, r) {
    function s(i, o) {
        return "[Axios v" + Ic + "] Transitional option '" + i + "'" + o + (r ? ". " + r : "")
    }
    return (i, o, a) => {
        if (t === !1)
            throw new D(s(o, " has been removed" + (n ? " in " + n : "")),D.ERR_DEPRECATED);
        return n && !ph[o] && (ph[o] = !0,
        console.warn(s(o, " has been deprecated since v" + n + " and will be removed in the near future"))),
        t ? t(i, o, a) : !0
    }
}
;
ua.spelling = function(t) {
    return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`),
    !0)
}
;
function w2(e, t, n) {
    if (typeof e != "object")
        throw new D("options must be an object",D.ERR_BAD_OPTION_VALUE);
    const r = Object.keys(e);
    let s = r.length;
    for (; s-- > 0; ) {
        const i = r[s]
          , o = Object.prototype.hasOwnProperty.call(t, i) ? t[i] : void 0;
        if (o) {
            const a = e[i]
              , l = a === void 0 || o(a, i, e);
            if (l !== !0)
                throw new D("option " + i + " must be " + l,D.ERR_BAD_OPTION_VALUE);
            continue
        }
        if (n !== !0)
            throw new D("Unknown option " + i,D.ERR_BAD_OPTION)
    }
}
const ro = {
    assertOptions: w2,
    validators: ua
}
  , ht = ro.validators;
let Gn = class {
    constructor(t) {
        this.defaults = t || {},
        this.interceptors = {
            request: new ih,
            response: new ih
        }
    }
    async request(t, n) {
        try {
            return await this._request(t, n)
        } catch (r) {
            if (r instanceof Error) {
                let s = {};
                Error.captureStackTrace ? Error.captureStackTrace(s) : s = new Error;
                const i = ( () => {
                    if (!s.stack)
                        return "";
                    const o = s.stack.indexOf(`
`);
                    return o === -1 ? "" : s.stack.slice(o + 1)
                }
                )();
                try {
                    if (!r.stack)
                        r.stack = i;
                    else if (i) {
                        const o = i.indexOf(`
`)
                          , a = o === -1 ? -1 : i.indexOf(`
`, o + 1)
                          , l = a === -1 ? "" : i.slice(a + 1);
                        String(r.stack).endsWith(l) || (r.stack += `
` + i)
                    }
                } catch {}
            }
            throw r
        }
    }
    _request(t, n) {
        typeof t == "string" ? (n = n || {},
        n.url = t) : n = t || {},
        n = nr(this.defaults, n);
        const {transitional: r, paramsSerializer: s, headers: i} = n;
        r !== void 0 && ro.assertOptions(r, {
            silentJSONParsing: ht.transitional(ht.boolean),
            forcedJSONParsing: ht.transitional(ht.boolean),
            clarifyTimeoutError: ht.transitional(ht.boolean),
            legacyInterceptorReqResOrdering: ht.transitional(ht.boolean)
        }, !1),
        s != null && (C.isFunction(s) ? n.paramsSerializer = {
            serialize: s
        } : ro.assertOptions(s, {
            encode: ht.function,
            serialize: ht.function
        }, !0)),
        n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0),
        ro.assertOptions(n, {
            baseUrl: ht.spelling("baseURL"),
            withXsrfToken: ht.spelling("withXSRFToken")
        }, !0),
        n.method = (n.method || this.defaults.method || "get").toLowerCase();
        let o = i && C.merge(i.common, i[n.method]);
        i && C.forEach(["delete", "get", "head", "post", "put", "patch", "query", "common"], x => {
            delete i[x]
        }
        ),
        n.headers = $e.concat(o, i);
        const a = [];
        let l = !0;
        this.interceptors.request.forEach(function(g) {
            if (typeof g.runWhen == "function" && g.runWhen(n) === !1)
                return;
            l = l && g.synchronous;
            const k = n.transitional || Oc;
            k && k.legacyInterceptorReqResOrdering ? a.unshift(g.fulfilled, g.rejected) : a.push(g.fulfilled, g.rejected)
        });
        const u = [];
        this.interceptors.response.forEach(function(g) {
            u.push(g.fulfilled, g.rejected)
        });
        let f, d = 0, h;
        if (!l) {
            const x = [hh.bind(this), void 0];
            for (x.unshift(...a),
            x.push(...u),
            h = x.length,
            f = Promise.resolve(n); d < h; )
                f = f.then(x[d++], x[d++]);
            return f
        }
        h = a.length;
        let y = n;
        for (; d < h; ) {
            const x = a[d++]
              , g = a[d++];
            try {
                y = x(y)
            } catch (k) {
                g.call(this, k);
                break
            }
        }
        try {
            f = hh.call(this, y)
        } catch (x) {
            return Promise.reject(x)
        }
        for (d = 0,
        h = u.length; d < h; )
            f = f.then(u[d++], u[d++]);
        return f
    }
    getUri(t) {
        t = nr(this.defaults, t);
        const n = Sg(t.baseURL, t.url, t.allowAbsoluteUrls);
        return vg(n, t.params, t.paramsSerializer)
    }
}
;
C.forEach(["delete", "get", "head", "options"], function(t) {
    Gn.prototype[t] = function(n, r) {
        return this.request(nr(r || {}, {
            method: t,
            url: n,
            data: (r || {}).data
        }))
    }
});
C.forEach(["post", "put", "patch", "query"], function(t) {
    function n(r) {
        return function(i, o, a) {
            return this.request(nr(a || {}, {
                method: t,
                headers: r ? {
                    "Content-Type": "multipart/form-data"
                } : {},
                url: i,
                data: o
            }))
        }
    }
    Gn.prototype[t] = n(),
    t !== "query" && (Gn.prototype[t + "Form"] = n(!0))
});
let k2 = class jg {
    constructor(t) {
        if (typeof t != "function")
            throw new TypeError("executor must be a function.");
        let n;
        this.promise = new Promise(function(i) {
            n = i
        }
        );
        const r = this;
        this.promise.then(s => {
            if (!r._listeners)
                return;
            let i = r._listeners.length;
            for (; i-- > 0; )
                r._listeners[i](s);
            r._listeners = null
        }
        ),
        this.promise.then = s => {
            let i;
            const o = new Promise(a => {
                r.subscribe(a),
                i = a
            }
            ).then(s);
            return o.cancel = function() {
                r.unsubscribe(i)
            }
            ,
            o
        }
        ,
        t(function(i, o, a) {
            r.reason || (r.reason = new di(i,o,a),
            n(r.reason))
        })
    }
    throwIfRequested() {
        if (this.reason)
            throw this.reason
    }
    subscribe(t) {
        if (this.reason) {
            t(this.reason);
            return
        }
        this._listeners ? this._listeners.push(t) : this._listeners = [t]
    }
    unsubscribe(t) {
        if (!this._listeners)
            return;
        const n = this._listeners.indexOf(t);
        n !== -1 && this._listeners.splice(n, 1)
    }
    toAbortSignal() {
        const t = new AbortController
          , n = r => {
            t.abort(r)
        }
        ;
        return this.subscribe(n),
        t.signal.unsubscribe = () => this.unsubscribe(n),
        t.signal
    }
    static source() {
        let t;
        return {
            token: new jg(function(s) {
                t = s
            }
            ),
            cancel: t
        }
    }
}
;
function b2(e) {
    return function(n) {
        return e.apply(null, n)
    }
}
function S2(e) {
    return C.isObject(e) && e.isAxiosError === !0
}
const mu = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    PayloadTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    UnprocessableEntity: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511,
    WebServerIsDown: 521,
    ConnectionTimedOut: 522,
    OriginIsUnreachable: 523,
    TimeoutOccurred: 524,
    SslHandshakeFailed: 525,
    InvalidSslCertificate: 526
};
Object.entries(mu).forEach( ([e,t]) => {
    mu[t] = e
}
);
function Tg(e) {
    const t = new Gn(e)
      , n = ag(Gn.prototype.request, t);
    return C.extend(n, Gn.prototype, t, {
        allOwnKeys: !0
    }),
    C.extend(n, t, null, {
        allOwnKeys: !0
    }),
    n.create = function(s) {
        return Tg(nr(e, s))
    }
    ,
    n
}
const ve = Tg(ci);
ve.Axios = Gn;
ve.CanceledError = di;
ve.CancelToken = k2;
ve.isCancel = kg;
ve.VERSION = Ic;
ve.toFormData = la;
ve.AxiosError = D;
ve.Cancel = ve.CanceledError;
ve.all = function(t) {
    return Promise.all(t)
}
;
ve.spread = b2;
ve.isAxiosError = S2;
ve.mergeConfig = nr;
ve.AxiosHeaders = $e;
ve.formToJSON = e => wg(C.isHTMLForm(e) ? new FormData(e) : e);
ve.getAdapter = Eg.getAdapter;
ve.HttpStatusCode = mu;
ve.default = ve;
const {Axios: JT, AxiosError: ZT, CanceledError: eP, isCancel: tP, CancelToken: nP, VERSION: rP, all: sP, Cancel: iP, isAxiosError: oP, spread: aP, toFormData: lP, AxiosHeaders: uP, HttpStatusCode: cP, formToJSON: dP, getAdapter: fP, mergeConfig: hP, create: pP} = ve
  , C2 = {
    BASE_URL: "/",
    DEV: !1,
    MODE: "production",
    PROD: !0,
    SSR: !1
}
  , N2 = () => {
    try {
        const e = C2;
        if (e && e.VITE_API_BASE_URL)
            return e.VITE_API_BASE_URL
    } catch {}
    return "http://127.0.0.1:8000/api"
}
  , E2 = N2()
  , ie = ve.create({
    baseURL: E2,
    headers: {
        "Content-Type": "application/json"
    }
});
ie.interceptors.request.use(e => {
    const t = localStorage.getItem("token");
    return t && (e.headers.Authorization = `Bearer ${t}`),
    e
}
, e => Promise.reject(e));
ie.interceptors.response.use(e => e, e => {
    var t;
    return ((t = e.response) == null ? void 0 : t.status) === 401 && (localStorage.removeItem("token"),
    localStorage.removeItem("user"),
    window.location.href = "/admin/login"),
    Promise.reject(e)
}
);
const ke = {
    login: async e => (await ie.post("/user_auth/", e)).data,
    changePassword: async e => (await ie.put("/auth/change-password/", e)).data,
    getProjects: async () => (await ie.get("/projects/")).data,
    createProject: async e => (await ie.post("/projects/", e, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })).data,
    updateProject: async (e, t) => (await ie.put(`/projects/${e}/`, t, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })).data,
    deleteProject: async e => {
        await ie.delete(`/projects/${e}/`)
    }
    ,
    getCategories: async () => (await ie.get("/categories/")).data,
    createCategory: async e => (await ie.post("/categories/", e)).data,
    updateCategory: async (e, t) => (await ie.put(`/categories/${e}/`, t)).data,
    deleteCategory: async e => {
        await ie.delete(`/categories/${e}/`)
    }
    ,
    getSkills: async () => (await ie.get("/skills/")).data,
    createSkill: async e => (await ie.post("/skills/", e)).data,
    updateSkill: async (e, t) => (await ie.put(`/skills/${e}/`, t)).data,
    deleteSkill: async e => {
        await ie.delete(`/skills/${e}/`)
    }
    ,
    getCertifications: async () => (await ie.get("/certifications/")).data,
    createCertification: async e => (await ie.post("/certifications/", e, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })).data,
    updateCertification: async (e, t) => (await ie.put(`/certifications/${e}/`, t, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })).data,
    deleteCertification: async e => {
        await ie.delete(`/certifications/${e}/`)
    }
    ,
    getContent: async () => (await ie.get("/content/")).data,
    updateContent: async e => (await ie.put("/content/", e)).data
}
  , Pg = b.createContext(void 0);
function j2({children: e}) {
    const [t,n] = b.useState( () => {
        const o = localStorage.getItem("token")
          , a = localStorage.getItem("user")
          , l = a ? JSON.parse(a) : null;
        return {
            isAuthenticated: !!o,
            user: l,
            token: o
        }
    }
    )
      , r = Qr()
      , s = async o => {
        try {
            const a = await ke.login(o)
              , {token: l, user: u} = a;
            localStorage.setItem("token", l),
            localStorage.setItem("user", JSON.stringify(u)),
            n({
                isAuthenticated: !0,
                user: u,
                token: l
            }),
            X.success("Login successful"),
            r("/admin")
        } catch (a) {
            throw X.error("Invalid credentials"),
            a
        }
    }
      , i = () => {
        localStorage.removeItem("token"),
        localStorage.removeItem("user"),
        n({
            isAuthenticated: !1,
            user: null,
            token: null
        }),
        r("/admin/login"),
        X.success("Logged out successfully")
    }
    ;
    return c.jsx(Pg.Provider, {
        value: {
            ...t,
            login: s,
            logout: i
        },
        children: e
    })
}
function Bc() {
    const e = b.useContext(Pg);
    if (e === void 0)
        throw new Error("useAuth must be used within an AuthProvider");
    return e
}
const T2 = e => {
    if (Array.isArray(e))
        return e.filter(t => typeof t == "string");
    if (typeof e == "string")
        try {
            const t = JSON.parse(e);
            return Array.isArray(t) ? t.filter(n => typeof n == "string") : [e]
        } catch {
            return e ? [e] : []
        }
    return []
}
  , _g = "__portfolioDataContext"
  , Rg = globalThis
  , zc = Rg[_g] ?? b.createContext(void 0);
Rg[_g] = zc;
function P2({children: e}) {
    const [t,n] = b.useState([])
      , [r,s] = b.useState([])
      , [i,o] = b.useState([])
      , [a,l] = b.useState([])
      , [u,f] = b.useState(null)
      , [d,h] = b.useState(!0)
      , [y,x] = b.useState(null)
      , g = async () => {
        try {
            const N = (await ke.getProjects()).map(j => {
                const E = r.find(F => F.id === j.category);
                return {
                    ...j,
                    tech_stack: T2(j.tech_stack),
                    categoryName: E == null ? void 0 : E.name
                }
            }
            );
            n(N)
        } catch {
            n([])
        }
    }
      , k = async () => {
        try {
            const S = await ke.getCategories();
            s(S)
        } catch {
            s([])
        }
    }
      , p = async () => {
        try {
            const N = (await ke.getSkills()).map(j => {
                const E = r.find(F => F.id === j.category);
                return {
                    ...j,
                    categoryName: E == null ? void 0 : E.name
                }
            }
            );
            o(N)
        } catch {
            o([])
        }
    }
      , m = async () => {
        try {
            const S = await ke.getCertifications();
            l(S)
        } catch {
            l([])
        }
    }
      , v = async () => {
        try {
            const S = await ke.getContent();
            f(S)
        } catch {
            f(null)
        }
    }
      , w = async () => {
        h(!0),
        x(null);
        try {
            await Promise.all([k(), g(), p(), m(), v()])
        } catch {
            x("Failed to load data. Please check your API connection.")
        } finally {
            h(!1)
        }
    }
    ;
    return b.useEffect( () => {
        w()
    }
    , []),
    c.jsx(zc.Provider, {
        value: {
            projects: t,
            categories: r,
            skills: i,
            certifications: a,
            content: u,
            loading: d,
            error: y,
            refetchProjects: g,
            refetchCategories: k,
            refetchSkills: p,
            refetchCertifications: m,
            refetchContent: v,
            refetchAll: w
        },
        children: e
    })
}
function Ke() {
    const e = b.useContext(zc);
    if (e === void 0)
        throw new Error("useData must be used within a DataProvider");
    return e
}
function _2({children: e}) {
    const {isAuthenticated: t} = Bc();
    return t ? c.jsx(c.Fragment, {
        children: e
    }) : c.jsx(ig, {
        to: "/admin/login",
        replace: !0
    })
}
const Uc = b.createContext({});
function $c(e) {
    const t = b.useRef(null);
    return t.current === null && (t.current = e()),
    t.current
}
const ca = b.createContext(null)
  , Hc = b.createContext({
    transformPagePoint: e => e,
    isStatic: !1,
    reducedMotion: "never"
});
class R2 extends b.Component {
    getSnapshotBeforeUpdate(t) {
        const n = this.props.childRef.current;
        if (n && t.isPresent && !this.props.isPresent) {
            const r = this.props.sizeRef.current;
            r.height = n.offsetHeight || 0,
            r.width = n.offsetWidth || 0,
            r.top = n.offsetTop,
            r.left = n.offsetLeft
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}
function A2({children: e, isPresent: t}) {
    const n = b.useId()
      , r = b.useRef(null)
      , s = b.useRef({
        width: 0,
        height: 0,
        top: 0,
        left: 0
    })
      , {nonce: i} = b.useContext(Hc);
    return b.useInsertionEffect( () => {
        const {width: o, height: a, top: l, left: u} = s.current;
        if (t || !r.current || !o || !a)
            return;
        r.current.dataset.motionPopId = n;
        const f = document.createElement("style");
        return i && (f.nonce = i),
        document.head.appendChild(f),
        f.sheet && f.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${o}px !important;
            height: ${a}px !important;
            top: ${l}px !important;
            left: ${u}px !important;
          }
        `),
        () => {
            document.head.removeChild(f)
        }
    }
    , [t]),
    c.jsx(R2, {
        isPresent: t,
        childRef: r,
        sizeRef: s,
        children: b.cloneElement(e, {
            ref: r
        })
    })
}
const D2 = ({children: e, initial: t, isPresent: n, onExitComplete: r, custom: s, presenceAffectsLayout: i, mode: o}) => {
    const a = $c(M2)
      , l = b.useId()
      , u = b.useCallback(d => {
        a.set(d, !0);
        for (const h of a.values())
            if (!h)
                return;
        r && r()
    }
    , [a, r])
      , f = b.useMemo( () => ({
        id: l,
        initial: t,
        isPresent: n,
        custom: s,
        onExitComplete: u,
        register: d => (a.set(d, !1),
        () => a.delete(d))
    }), i ? [Math.random(), u] : [n, u]);
    return b.useMemo( () => {
        a.forEach( (d, h) => a.set(h, !1))
    }
    , [n]),
    b.useEffect( () => {
        !n && !a.size && r && r()
    }
    , [n]),
    o === "popLayout" && (e = c.jsx(A2, {
        isPresent: n,
        children: e
    })),
    c.jsx(ca.Provider, {
        value: f,
        children: e
    })
}
;
function M2() {
    return new Map
}
function Ag(e=!0) {
    const t = b.useContext(ca);
    if (t === null)
        return [!0, null];
    const {isPresent: n, onExitComplete: r, register: s} = t
      , i = b.useId();
    b.useEffect( () => {
        e && s(i)
    }
    , [e]);
    const o = b.useCallback( () => e && r && r(i), [i, r, e]);
    return !n && r ? [!1, o] : [!0]
}
const Fi = e => e.key || "";
function mh(e) {
    const t = [];
    return b.Children.forEach(e, n => {
        b.isValidElement(n) && t.push(n)
    }
    ),
    t
}
const Wc = typeof window < "u"
  , Dg = Wc ? b.useLayoutEffect : b.useEffect
  , Mg = ({children: e, custom: t, initial: n=!0, onExitComplete: r, presenceAffectsLayout: s=!0, mode: i="sync", propagate: o=!1}) => {
    const [a,l] = Ag(o)
      , u = b.useMemo( () => mh(e), [e])
      , f = o && !a ? [] : u.map(Fi)
      , d = b.useRef(!0)
      , h = b.useRef(u)
      , y = $c( () => new Map)
      , [x,g] = b.useState(u)
      , [k,p] = b.useState(u);
    Dg( () => {
        d.current = !1,
        h.current = u;
        for (let w = 0; w < k.length; w++) {
            const S = Fi(k[w]);
            f.includes(S) ? y.delete(S) : y.get(S) !== !0 && y.set(S, !1)
        }
    }
    , [k, f.length, f.join("-")]);
    const m = [];
    if (u !== x) {
        let w = [...u];
        for (let S = 0; S < k.length; S++) {
            const N = k[S]
              , j = Fi(N);
            f.includes(j) || (w.splice(S, 0, N),
            m.push(N))
        }
        i === "wait" && m.length && (w = m),
        p(mh(w)),
        g(u);
        return
    }
    const {forceRender: v} = b.useContext(Uc);
    return c.jsx(c.Fragment, {
        children: k.map(w => {
            const S = Fi(w)
              , N = o && !a ? !1 : u === k || f.includes(S)
              , j = () => {
                if (y.has(S))
                    y.set(S, !0);
                else
                    return;
                let E = !0;
                y.forEach(F => {
                    F || (E = !1)
                }
                ),
                E && (v == null || v(),
                p(h.current),
                o && (l == null || l()),
                r && r())
            }
            ;
            return c.jsx(D2, {
                isPresent: N,
                initial: !d.current || n ? void 0 : !1,
                custom: N ? void 0 : t,
                presenceAffectsLayout: s,
                mode: i,
                onExitComplete: N ? void 0 : j,
                children: w
            }, S)
        }
        )
    })
}
  , ot = e => e;
let Lg = ot;
function Kc(e) {
    let t;
    return () => (t === void 0 && (t = e()),
    t)
}
const Ur = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r
}
  , Jt = e => e * 1e3
  , Zt = e => e / 1e3
  , L2 = {
    useManualTiming: !1
};
function O2(e) {
    let t = new Set
      , n = new Set
      , r = !1
      , s = !1;
    const i = new WeakSet;
    let o = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    };
    function a(u) {
        i.has(u) && (l.schedule(u),
        e()),
        u(o)
    }
    const l = {
        schedule: (u, f=!1, d=!1) => {
            const y = d && r ? t : n;
            return f && i.add(u),
            y.has(u) || y.add(u),
            u
        }
        ,
        cancel: u => {
            n.delete(u),
            i.delete(u)
        }
        ,
        process: u => {
            if (o = u,
            r) {
                s = !0;
                return
            }
            r = !0,
            [t,n] = [n, t],
            t.forEach(a),
            t.clear(),
            r = !1,
            s && (s = !1,
            l.process(u))
        }
    };
    return l
}
const Bi = ["read", "resolveKeyframes", "update", "preRender", "render", "postRender"]
  , V2 = 40;
function Og(e, t) {
    let n = !1
      , r = !0;
    const s = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , i = () => n = !0
      , o = Bi.reduce( (p, m) => (p[m] = O2(i),
    p), {})
      , {read: a, resolveKeyframes: l, update: u, preRender: f, render: d, postRender: h} = o
      , y = () => {
        const p = performance.now();
        n = !1,
        s.delta = r ? 1e3 / 60 : Math.max(Math.min(p - s.timestamp, V2), 1),
        s.timestamp = p,
        s.isProcessing = !0,
        a.process(s),
        l.process(s),
        u.process(s),
        f.process(s),
        d.process(s),
        h.process(s),
        s.isProcessing = !1,
        n && t && (r = !1,
        e(y))
    }
      , x = () => {
        n = !0,
        r = !0,
        s.isProcessing || e(y)
    }
    ;
    return {
        schedule: Bi.reduce( (p, m) => {
            const v = o[m];
            return p[m] = (w, S=!1, N=!1) => (n || x(),
            v.schedule(w, S, N)),
            p
        }
        , {}),
        cancel: p => {
            for (let m = 0; m < Bi.length; m++)
                o[Bi[m]].cancel(p)
        }
        ,
        state: s,
        steps: o
    }
}
const {schedule: ne, cancel: Pn, state: _e, steps: tl} = Og(typeof requestAnimationFrame < "u" ? requestAnimationFrame : ot, !0)
  , Vg = b.createContext({
    strict: !1
})
  , gh = {
    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
}
  , $r = {};
for (const e in gh)
    $r[e] = {
        isEnabled: t => gh[e].some(n => !!t[n])
    };
function I2(e) {
    for (const t in e)
        $r[t] = {
            ...$r[t],
            ...e[t]
        }
}
const F2 = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);
function Mo(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || F2.has(e)
}
let Ig = e => !Mo(e);
function B2(e) {
    e && (Ig = t => t.startsWith("on") ? !Mo(t) : e(t))
}
try {
    B2(require("@emotion/is-prop-valid").default)
} catch {}
function z2(e, t, n) {
    const r = {};
    for (const s in e)
        s === "values" && typeof e.values == "object" || (Ig(s) || n === !0 && Mo(s) || !t && !Mo(s) || e.draggable && s.startsWith("onDrag")) && (r[s] = e[s]);
    return r
}
function U2(e) {
    if (typeof Proxy > "u")
        return e;
    const t = new Map
      , n = (...r) => e(...r);
    return new Proxy(n,{
        get: (r, s) => s === "create" ? e : (t.has(s) || t.set(s, e(s)),
        t.get(s))
    })
}
const da = b.createContext({});
function Qs(e) {
    return typeof e == "string" || Array.isArray(e)
}
function fa(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}
const qc = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"]
  , Yc = ["initial", ...qc];
function ha(e) {
    return fa(e.animate) || Yc.some(t => Qs(e[t]))
}
function Fg(e) {
    return !!(ha(e) || e.variants)
}
function $2(e, t) {
    if (ha(e)) {
        const {initial: n, animate: r} = e;
        return {
            initial: n === !1 || Qs(n) ? n : void 0,
            animate: Qs(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}
function H2(e) {
    const {initial: t, animate: n} = $2(e, b.useContext(da));
    return b.useMemo( () => ({
        initial: t,
        animate: n
    }), [yh(t), yh(n)])
}
function yh(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const W2 = Symbol.for("motionComponentSymbol");
function Sr(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}
function K2(e, t, n) {
    return b.useCallback(r => {
        r && e.onMount && e.onMount(r),
        t && (r ? t.mount(r) : t.unmount()),
        n && (typeof n == "function" ? n(r) : Sr(n) && (n.current = r))
    }
    , [t])
}
const Gc = e => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase()
  , q2 = "framerAppearId"
  , Bg = "data-" + Gc(q2)
  , {schedule: Xc} = Og(queueMicrotask, !1)
  , zg = b.createContext({});
function Y2(e, t, n, r, s) {
    var i, o;
    const {visualElement: a} = b.useContext(da)
      , l = b.useContext(Vg)
      , u = b.useContext(ca)
      , f = b.useContext(Hc).reducedMotion
      , d = b.useRef(null);
    r = r || l.renderer,
    !d.current && r && (d.current = r(e, {
        visualState: t,
        parent: a,
        props: n,
        presenceContext: u,
        blockInitialAnimation: u ? u.initial === !1 : !1,
        reducedMotionConfig: f
    }));
    const h = d.current
      , y = b.useContext(zg);
    h && !h.projection && s && (h.type === "html" || h.type === "svg") && G2(d.current, n, s, y);
    const x = b.useRef(!1);
    b.useInsertionEffect( () => {
        h && x.current && h.update(n, u)
    }
    );
    const g = n[Bg]
      , k = b.useRef(!!g && !(!((i = window.MotionHandoffIsComplete) === null || i === void 0) && i.call(window, g)) && ((o = window.MotionHasOptimisedAnimation) === null || o === void 0 ? void 0 : o.call(window, g)));
    return Dg( () => {
        h && (x.current = !0,
        window.MotionIsMounted = !0,
        h.updateFeatures(),
        Xc.render(h.render),
        k.current && h.animationState && h.animationState.animateChanges())
    }
    ),
    b.useEffect( () => {
        h && (!k.current && h.animationState && h.animationState.animateChanges(),
        k.current && (queueMicrotask( () => {
            var p;
            (p = window.MotionHandoffMarkAsComplete) === null || p === void 0 || p.call(window, g)
        }
        ),
        k.current = !1))
    }
    ),
    h
}
function G2(e, t, n, r) {
    const {layoutId: s, layout: i, drag: o, dragConstraints: a, layoutScroll: l, layoutRoot: u} = t;
    e.projection = new n(e.latestValues,t["data-framer-portal-id"] ? void 0 : Ug(e.parent)),
    e.projection.setOptions({
        layoutId: s,
        layout: i,
        alwaysMeasureLayout: !!o || a && Sr(a),
        visualElement: e,
        animationType: typeof i == "string" ? i : "both",
        initialPromotionConfig: r,
        layoutScroll: l,
        layoutRoot: u
    })
}
function Ug(e) {
    if (e)
        return e.options.allowProjection !== !1 ? e.projection : Ug(e.parent)
}
function X2({preloadedFeatures: e, createVisualElement: t, useRender: n, useVisualState: r, Component: s}) {
    var i, o;
    e && I2(e);
    function a(u, f) {
        let d;
        const h = {
            ...b.useContext(Hc),
            ...u,
            layoutId: Q2(u)
        }
          , {isStatic: y} = h
          , x = H2(u)
          , g = r(u, y);
        if (!y && Wc) {
            J2();
            const k = Z2(h);
            d = k.MeasureLayout,
            x.visualElement = Y2(s, g, h, t, k.ProjectionNode)
        }
        return c.jsxs(da.Provider, {
            value: x,
            children: [d && x.visualElement ? c.jsx(d, {
                visualElement: x.visualElement,
                ...h
            }) : null, n(s, u, K2(g, x.visualElement, f), g, y, x.visualElement)]
        })
    }
    a.displayName = `motion.${typeof s == "string" ? s : `create(${(o = (i = s.displayName) !== null && i !== void 0 ? i : s.name) !== null && o !== void 0 ? o : ""})`}`;
    const l = b.forwardRef(a);
    return l[W2] = s,
    l
}
function Q2({layoutId: e}) {
    const t = b.useContext(Uc).id;
    return t && e !== void 0 ? t + "-" + e : e
}
function J2(e, t) {
    b.useContext(Vg).strict
}
function Z2(e) {
    const {drag: t, layout: n} = $r;
    if (!t && !n)
        return {};
    const r = {
        ...t,
        ...n
    };
    return {
        MeasureLayout: t != null && t.isEnabled(e) || n != null && n.isEnabled(e) ? r.MeasureLayout : void 0,
        ProjectionNode: r.ProjectionNode
    }
}
const eS = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function Qc(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(eS.indexOf(e) > -1 || /[A-Z]/u.test(e))
}
function xh(e) {
    const t = [{}, {}];
    return e == null || e.values.forEach( (n, r) => {
        t[0][r] = n.get(),
        t[1][r] = n.getVelocity()
    }
    ),
    t
}
function Jc(e, t, n, r) {
    if (typeof t == "function") {
        const [s,i] = xh(r);
        t = t(n !== void 0 ? n : e.custom, s, i)
    }
    if (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function") {
        const [s,i] = xh(r);
        t = t(n !== void 0 ? n : e.custom, s, i)
    }
    return t
}
const gu = e => Array.isArray(e)
  , tS = e => !!(e && typeof e == "object" && e.mix && e.toValue)
  , nS = e => gu(e) ? e[e.length - 1] || 0 : e
  , Fe = e => !!(e && e.getVelocity);
function so(e) {
    const t = Fe(e) ? e.get() : e;
    return tS(t) ? t.toValue() : t
}
function rS({scrapeMotionValuesFromProps: e, createRenderState: t, onUpdate: n}, r, s, i) {
    const o = {
        latestValues: sS(r, s, i, e),
        renderState: t()
    };
    return n && (o.onMount = a => n({
        props: r,
        current: a,
        ...o
    }),
    o.onUpdate = a => n(a)),
    o
}
const $g = e => (t, n) => {
    const r = b.useContext(da)
      , s = b.useContext(ca)
      , i = () => rS(e, t, r, s);
    return n ? i() : $c(i)
}
;
function sS(e, t, n, r) {
    const s = {}
      , i = r(e, {});
    for (const h in i)
        s[h] = so(i[h]);
    let {initial: o, animate: a} = e;
    const l = ha(e)
      , u = Fg(e);
    t && u && !l && e.inherit !== !1 && (o === void 0 && (o = t.initial),
    a === void 0 && (a = t.animate));
    let f = n ? n.initial === !1 : !1;
    f = f || o === !1;
    const d = f ? a : o;
    if (d && typeof d != "boolean" && !fa(d)) {
        const h = Array.isArray(d) ? d : [d];
        for (let y = 0; y < h.length; y++) {
            const x = Jc(e, h[y]);
            if (x) {
                const {transitionEnd: g, transition: k, ...p} = x;
                for (const m in p) {
                    let v = p[m];
                    if (Array.isArray(v)) {
                        const w = f ? v.length - 1 : 0;
                        v = v[w]
                    }
                    v !== null && (s[m] = v)
                }
                for (const m in g)
                    s[m] = g[m]
            }
        }
    }
    return s
}
const Zr = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"]
  , ir = new Set(Zr)
  , Hg = e => t => typeof t == "string" && t.startsWith(e)
  , Wg = Hg("--")
  , iS = Hg("var(--")
  , Zc = e => iS(e) ? oS.test(e.split("/*")[0].trim()) : !1
  , oS = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu
  , Kg = (e, t) => t && typeof e == "number" ? t.transform(e) : e
  , sn = (e, t, n) => n > t ? t : n < e ? e : n
  , es = {
    test: e => typeof e == "number",
    parse: parseFloat,
    transform: e => e
}
  , Js = {
    ...es,
    transform: e => sn(0, 1, e)
}
  , zi = {
    ...es,
    default: 1
}
  , fi = e => ({
    test: t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
})
  , cn = fi("deg")
  , Bt = fi("%")
  , I = fi("px")
  , aS = fi("vh")
  , lS = fi("vw")
  , vh = {
    ...Bt,
    parse: e => Bt.parse(e) / 100,
    transform: e => Bt.transform(e * 100)
}
  , uS = {
    borderWidth: I,
    borderTopWidth: I,
    borderRightWidth: I,
    borderBottomWidth: I,
    borderLeftWidth: I,
    borderRadius: I,
    radius: I,
    borderTopLeftRadius: I,
    borderTopRightRadius: I,
    borderBottomRightRadius: I,
    borderBottomLeftRadius: I,
    width: I,
    maxWidth: I,
    height: I,
    maxHeight: I,
    top: I,
    right: I,
    bottom: I,
    left: I,
    padding: I,
    paddingTop: I,
    paddingRight: I,
    paddingBottom: I,
    paddingLeft: I,
    margin: I,
    marginTop: I,
    marginRight: I,
    marginBottom: I,
    marginLeft: I,
    backgroundPositionX: I,
    backgroundPositionY: I
}
  , cS = {
    rotate: cn,
    rotateX: cn,
    rotateY: cn,
    rotateZ: cn,
    scale: zi,
    scaleX: zi,
    scaleY: zi,
    scaleZ: zi,
    skew: cn,
    skewX: cn,
    skewY: cn,
    distance: I,
    translateX: I,
    translateY: I,
    translateZ: I,
    x: I,
    y: I,
    z: I,
    perspective: I,
    transformPerspective: I,
    opacity: Js,
    originX: vh,
    originY: vh,
    originZ: I
}
  , wh = {
    ...es,
    transform: Math.round
}
  , ed = {
    ...uS,
    ...cS,
    zIndex: wh,
    size: I,
    fillOpacity: Js,
    strokeOpacity: Js,
    numOctaves: wh
}
  , dS = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
}
  , fS = Zr.length;
function hS(e, t, n) {
    let r = ""
      , s = !0;
    for (let i = 0; i < fS; i++) {
        const o = Zr[i]
          , a = e[o];
        if (a === void 0)
            continue;
        let l = !0;
        if (typeof a == "number" ? l = a === (o.startsWith("scale") ? 1 : 0) : l = parseFloat(a) === 0,
        !l || n) {
            const u = Kg(a, ed[o]);
            if (!l) {
                s = !1;
                const f = dS[o] || o;
                r += `${f}(${u}) `
            }
            n && (t[o] = u)
        }
    }
    return r = r.trim(),
    n ? r = n(t, s ? "" : r) : s && (r = "none"),
    r
}
function td(e, t, n) {
    const {style: r, vars: s, transformOrigin: i} = e;
    let o = !1
      , a = !1;
    for (const l in t) {
        const u = t[l];
        if (ir.has(l)) {
            o = !0;
            continue
        } else if (Wg(l)) {
            s[l] = u;
            continue
        } else {
            const f = Kg(u, ed[l]);
            l.startsWith("origin") ? (a = !0,
            i[l] = f) : r[l] = f
        }
    }
    if (t.transform || (o || n ? r.transform = hS(t, e.transform, n) : r.transform && (r.transform = "none")),
    a) {
        const {originX: l="50%", originY: u="50%", originZ: f=0} = i;
        r.transformOrigin = `${l} ${u} ${f}`
    }
}
const pS = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
}
  , mS = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
function gS(e, t, n=1, r=0, s=!0) {
    e.pathLength = 1;
    const i = s ? pS : mS;
    e[i.offset] = I.transform(-r);
    const o = I.transform(t)
      , a = I.transform(n);
    e[i.array] = `${o} ${a}`
}
function kh(e, t, n) {
    return typeof e == "string" ? e : I.transform(t + n * e)
}
function yS(e, t, n) {
    const r = kh(t, e.x, e.width)
      , s = kh(n, e.y, e.height);
    return `${r} ${s}`
}
function nd(e, {attrX: t, attrY: n, attrScale: r, originX: s, originY: i, pathLength: o, pathSpacing: a=1, pathOffset: l=0, ...u}, f, d) {
    if (td(e, u, d),
    f) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style,
    e.style = {};
    const {attrs: h, style: y, dimensions: x} = e;
    h.transform && (x && (y.transform = h.transform),
    delete h.transform),
    x && (s !== void 0 || i !== void 0 || y.transform) && (y.transformOrigin = yS(x, s !== void 0 ? s : .5, i !== void 0 ? i : .5)),
    t !== void 0 && (h.x = t),
    n !== void 0 && (h.y = n),
    r !== void 0 && (h.scale = r),
    o !== void 0 && gS(h, o, a, l, !1)
}
const rd = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
})
  , qg = () => ({
    ...rd(),
    attrs: {}
})
  , sd = e => typeof e == "string" && e.toLowerCase() === "svg";
function Yg(e, {style: t, vars: n}, r, s) {
    Object.assign(e.style, t, s && s.getProjectionStyles(r));
    for (const i in n)
        e.style.setProperty(i, n[i])
}
const Gg = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);
function Xg(e, t, n, r) {
    Yg(e, t, void 0, r);
    for (const s in t.attrs)
        e.setAttribute(Gg.has(s) ? s : Gc(s), t.attrs[s])
}
const Lo = {};
function xS(e) {
    Object.assign(Lo, e)
}
function Qg(e, {layout: t, layoutId: n}) {
    return ir.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Lo[e] || e === "opacity")
}
function id(e, t, n) {
    var r;
    const {style: s} = e
      , i = {};
    for (const o in s)
        (Fe(s[o]) || t.style && Fe(t.style[o]) || Qg(o, e) || ((r = n == null ? void 0 : n.getValue(o)) === null || r === void 0 ? void 0 : r.liveStyle) !== void 0) && (i[o] = s[o]);
    return i
}
function Jg(e, t, n) {
    const r = id(e, t, n);
    for (const s in e)
        if (Fe(e[s]) || Fe(t[s])) {
            const i = Zr.indexOf(s) !== -1 ? "attr" + s.charAt(0).toUpperCase() + s.substring(1) : s;
            r[i] = e[s]
        }
    return r
}
function vS(e, t) {
    try {
        t.dimensions = typeof e.getBBox == "function" ? e.getBBox() : e.getBoundingClientRect()
    } catch {
        t.dimensions = {
            x: 0,
            y: 0,
            width: 0,
            height: 0
        }
    }
}
const bh = ["x", "y", "width", "height", "cx", "cy", "r"]
  , wS = {
    useVisualState: $g({
        scrapeMotionValuesFromProps: Jg,
        createRenderState: qg,
        onUpdate: ({props: e, prevProps: t, current: n, renderState: r, latestValues: s}) => {
            if (!n)
                return;
            let i = !!e.drag;
            if (!i) {
                for (const a in s)
                    if (ir.has(a)) {
                        i = !0;
                        break
                    }
            }
            if (!i)
                return;
            let o = !t;
            if (t)
                for (let a = 0; a < bh.length; a++) {
                    const l = bh[a];
                    e[l] !== t[l] && (o = !0)
                }
            o && ne.read( () => {
                vS(n, r),
                ne.render( () => {
                    nd(r, s, sd(n.tagName), e.transformTemplate),
                    Xg(n, r)
                }
                )
            }
            )
        }
    })
}
  , kS = {
    useVisualState: $g({
        scrapeMotionValuesFromProps: id,
        createRenderState: rd
    })
};
function Zg(e, t, n) {
    for (const r in t)
        !Fe(t[r]) && !Qg(r, n) && (e[r] = t[r])
}
function bS({transformTemplate: e}, t) {
    return b.useMemo( () => {
        const n = rd();
        return td(n, t, e),
        Object.assign({}, n.vars, n.style)
    }
    , [t])
}
function SS(e, t) {
    const n = e.style || {}
      , r = {};
    return Zg(r, n, e),
    Object.assign(r, bS(e, t)),
    r
}
function CS(e, t) {
    const n = {}
      , r = SS(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1,
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none",
    r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    n.style = r,
    n
}
function NS(e, t, n, r) {
    const s = b.useMemo( () => {
        const i = qg();
        return nd(i, t, sd(r), e.transformTemplate),
        {
            ...i.attrs,
            style: {
                ...i.style
            }
        }
    }
    , [t]);
    if (e.style) {
        const i = {};
        Zg(i, e.style, e),
        s.style = {
            ...i,
            ...s.style
        }
    }
    return s
}
function ES(e=!1) {
    return (n, r, s, {latestValues: i}, o) => {
        const l = (Qc(n) ? NS : CS)(r, i, o, n)
          , u = z2(r, typeof n == "string", e)
          , f = n !== b.Fragment ? {
            ...u,
            ...l,
            ref: s
        } : {}
          , {children: d} = r
          , h = b.useMemo( () => Fe(d) ? d.get() : d, [d]);
        return b.createElement(n, {
            ...f,
            children: h
        })
    }
}
function jS(e, t) {
    return function(r, {forwardMotionProps: s}={
        forwardMotionProps: !1
    }) {
        const o = {
            ...Qc(r) ? wS : kS,
            preloadedFeatures: e,
            useRender: ES(s),
            createVisualElement: t,
            Component: r
        };
        return X2(o)
    }
}
function ey(e, t) {
    if (!Array.isArray(t))
        return !1;
    const n = t.length;
    if (n !== e.length)
        return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r])
            return !1;
    return !0
}
function pa(e, t, n) {
    const r = e.getProps();
    return Jc(r, t, n !== void 0 ? n : r.custom, e)
}
const TS = Kc( () => window.ScrollTimeline !== void 0);
class PS {
    constructor(t) {
        this.stop = () => this.runAll("stop"),
        this.animations = t.filter(Boolean)
    }
    get finished() {
        return Promise.all(this.animations.map(t => "finished"in t ? t.finished : t))
    }
    getAll(t) {
        return this.animations[0][t]
    }
    setAll(t, n) {
        for (let r = 0; r < this.animations.length; r++)
            this.animations[r][t] = n
    }
    attachTimeline(t, n) {
        const r = this.animations.map(s => {
            if (TS() && s.attachTimeline)
                return s.attachTimeline(t);
            if (typeof n == "function")
                return n(s)
        }
        );
        return () => {
            r.forEach( (s, i) => {
                s && s(),
                this.animations[i].stop()
            }
            )
        }
    }
    get time() {
        return this.getAll("time")
    }
    set time(t) {
        this.setAll("time", t)
    }
    get speed() {
        return this.getAll("speed")
    }
    set speed(t) {
        this.setAll("speed", t)
    }
    get startTime() {
        return this.getAll("startTime")
    }
    get duration() {
        let t = 0;
        for (let n = 0; n < this.animations.length; n++)
            t = Math.max(t, this.animations[n].duration);
        return t
    }
    runAll(t) {
        this.animations.forEach(n => n[t]())
    }
    flatten() {
        this.runAll("flatten")
    }
    play() {
        this.runAll("play")
    }
    pause() {
        this.runAll("pause")
    }
    cancel() {
        this.runAll("cancel")
    }
    complete() {
        this.runAll("complete")
    }
}
class _S extends PS {
    then(t, n) {
        return Promise.all(this.animations).then(t).catch(n)
    }
}
function od(e, t) {
    return e ? e[t] || e.default || e : void 0
}
const yu = 2e4;
function ty(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < yu; )
        t += n,
        r = e.next(t);
    return t >= yu ? 1 / 0 : t
}
function ad(e) {
    return typeof e == "function"
}
function Sh(e, t) {
    e.timeline = t,
    e.onfinish = null
}
const ld = e => Array.isArray(e) && typeof e[0] == "number"
  , RS = {
    linearEasing: void 0
};
function AS(e, t) {
    const n = Kc(e);
    return () => {
        var r;
        return (r = RS[t]) !== null && r !== void 0 ? r : n()
    }
}
const Oo = AS( () => {
    try {
        document.createElement("div").animate({
            opacity: 0
        }, {
            easing: "linear(0, 1)"
        })
    } catch {
        return !1
    }
    return !0
}
, "linearEasing")
  , ny = (e, t, n=10) => {
    let r = "";
    const s = Math.max(Math.round(t / n), 2);
    for (let i = 0; i < s; i++)
        r += e(Ur(0, s - 1, i)) + ", ";
    return `linear(${r.substring(0, r.length - 2)})`
}
;
function ry(e) {
    return !!(typeof e == "function" && Oo() || !e || typeof e == "string" && (e in xu || Oo()) || ld(e) || Array.isArray(e) && e.every(ry))
}
const gs = ([e,t,n,r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`
  , xu = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: gs([0, .65, .55, 1]),
    circOut: gs([.55, 0, 1, .45]),
    backIn: gs([.31, .01, .66, -.59]),
    backOut: gs([.33, 1.53, .69, .99])
};
function sy(e, t) {
    if (e)
        return typeof e == "function" && Oo() ? ny(e, t) : ld(e) ? gs(e) : Array.isArray(e) ? e.map(n => sy(n, t) || xu.easeOut) : xu[e]
}
const Et = {
    x: !1,
    y: !1
};
function iy() {
    return Et.x || Et.y
}
function DS(e, t, n) {
    var r;
    if (e instanceof Element)
        return [e];
    if (typeof e == "string") {
        let s = document;
        const i = (r = void 0) !== null && r !== void 0 ? r : s.querySelectorAll(e);
        return i ? Array.from(i) : []
    }
    return Array.from(e)
}
function oy(e, t) {
    const n = DS(e)
      , r = new AbortController
      , s = {
        passive: !0,
        ...t,
        signal: r.signal
    };
    return [n, s, () => r.abort()]
}
function Ch(e) {
    return t => {
        t.pointerType === "touch" || iy() || e(t)
    }
}
function MS(e, t, n={}) {
    const [r,s,i] = oy(e, n)
      , o = Ch(a => {
        const {target: l} = a
          , u = t(a);
        if (typeof u != "function" || !l)
            return;
        const f = Ch(d => {
            u(d),
            l.removeEventListener("pointerleave", f)
        }
        );
        l.addEventListener("pointerleave", f, s)
    }
    );
    return r.forEach(a => {
        a.addEventListener("pointerenter", o, s)
    }
    ),
    i
}
const ay = (e, t) => t ? e === t ? !0 : ay(e, t.parentElement) : !1
  , ud = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1
  , LS = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function OS(e) {
    return LS.has(e.tagName) || e.tabIndex !== -1
}
const ys = new WeakSet;
function Nh(e) {
    return t => {
        t.key === "Enter" && e(t)
    }
}
function nl(e, t) {
    e.dispatchEvent(new PointerEvent("pointer" + t,{
        isPrimary: !0,
        bubbles: !0
    }))
}
const VS = (e, t) => {
    const n = e.currentTarget;
    if (!n)
        return;
    const r = Nh( () => {
        if (ys.has(n))
            return;
        nl(n, "down");
        const s = Nh( () => {
            nl(n, "up")
        }
        )
          , i = () => nl(n, "cancel");
        n.addEventListener("keyup", s, t),
        n.addEventListener("blur", i, t)
    }
    );
    n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t)
}
;
function Eh(e) {
    return ud(e) && !iy()
}
function IS(e, t, n={}) {
    const [r,s,i] = oy(e, n)
      , o = a => {
        const l = a.currentTarget;
        if (!Eh(a) || ys.has(l))
            return;
        ys.add(l);
        const u = t(a)
          , f = (y, x) => {
            window.removeEventListener("pointerup", d),
            window.removeEventListener("pointercancel", h),
            !(!Eh(y) || !ys.has(l)) && (ys.delete(l),
            typeof u == "function" && u(y, {
                success: x
            }))
        }
          , d = y => {
            f(y, n.useGlobalTarget || ay(l, y.target))
        }
          , h = y => {
            f(y, !1)
        }
        ;
        window.addEventListener("pointerup", d, s),
        window.addEventListener("pointercancel", h, s)
    }
    ;
    return r.forEach(a => {
        !OS(a) && a.getAttribute("tabindex") === null && (a.tabIndex = 0),
        (n.useGlobalTarget ? window : a).addEventListener("pointerdown", o, s),
        a.addEventListener("focus", u => VS(u, s), s)
    }
    ),
    i
}
function FS(e) {
    return e === "x" || e === "y" ? Et[e] ? null : (Et[e] = !0,
    () => {
        Et[e] = !1
    }
    ) : Et.x || Et.y ? null : (Et.x = Et.y = !0,
    () => {
        Et.x = Et.y = !1
    }
    )
}
const ly = new Set(["width", "height", "top", "left", "right", "bottom", ...Zr]);
let io;
function BS() {
    io = void 0
}
const zt = {
    now: () => (io === void 0 && zt.set(_e.isProcessing || L2.useManualTiming ? _e.timestamp : performance.now()),
    io),
    set: e => {
        io = e,
        queueMicrotask(BS)
    }
};
function cd(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}
function dd(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
class fd {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return cd(this.subscriptions, t),
        () => dd(this.subscriptions, t)
    }
    notify(t, n, r) {
        const s = this.subscriptions.length;
        if (s)
            if (s === 1)
                this.subscriptions[0](t, n, r);
            else
                for (let i = 0; i < s; i++) {
                    const o = this.subscriptions[i];
                    o && o(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
function uy(e, t) {
    return t ? e * (1e3 / t) : 0
}
const jh = 30
  , zS = e => !isNaN(parseFloat(e));
class US {
    constructor(t, n={}) {
        this.version = "11.18.2",
        this.canTrackVelocity = null,
        this.events = {},
        this.updateAndNotify = (r, s=!0) => {
            const i = zt.now();
            this.updatedAt !== i && this.setPrevFrameValue(),
            this.prev = this.current,
            this.setCurrent(r),
            this.current !== this.prev && this.events.change && this.events.change.notify(this.current),
            s && this.events.renderRequest && this.events.renderRequest.notify(this.current)
        }
        ,
        this.hasAnimated = !1,
        this.setCurrent(t),
        this.owner = n.owner
    }
    setCurrent(t) {
        this.current = t,
        this.updatedAt = zt.now(),
        this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = zS(this.current))
    }
    setPrevFrameValue(t=this.current) {
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new fd);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(),
            ne.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : r
    }
    clearListeners() {
        for (const t in this.events)
            this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t,
        this.stopPassiveEffect = n
    }
    set(t, n=!0) {
        !n || !this.passiveEffect ? this.updateAndNotify(t, n) : this.passiveEffect(t, this.updateAndNotify)
    }
    setWithVelocity(t, n, r) {
        this.set(n),
        this.prev = void 0,
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt - r
    }
    jump(t, n=!0) {
        this.updateAndNotify(t),
        this.prev = t,
        this.prevUpdatedAt = this.prevFrameValue = void 0,
        n && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const t = zt.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > jh)
            return 0;
        const n = Math.min(this.updatedAt - this.prevUpdatedAt, jh);
        return uy(parseFloat(this.current) - parseFloat(this.prevFrameValue), n)
    }
    start(t) {
        return this.stop(),
        new Promise(n => {
            this.hasAnimated = !0,
            this.animation = t(n),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
function Zs(e, t) {
    return new US(e,t)
}
function $S(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Zs(n))
}
function HS(e, t) {
    const n = pa(e, t);
    let {transitionEnd: r={}, transition: s={}, ...i} = n || {};
    i = {
        ...i,
        ...r
    };
    for (const o in i) {
        const a = nS(i[o]);
        $S(e, o, a)
    }
}
function WS(e) {
    return !!(Fe(e) && e.add)
}
function vu(e, t) {
    const n = e.getValue("willChange");
    if (WS(n))
        return n.add(t)
}
function cy(e) {
    return e.props[Bg]
}
const dy = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e
  , KS = 1e-7
  , qS = 12;
function YS(e, t, n, r, s) {
    let i, o, a = 0;
    do
        o = t + (n - t) / 2,
        i = dy(o, r, s) - e,
        i > 0 ? n = o : t = o;
    while (Math.abs(i) > KS && ++a < qS);
    return o
}
function hi(e, t, n, r) {
    if (e === t && n === r)
        return ot;
    const s = i => YS(i, 0, 1, e, n);
    return i => i === 0 || i === 1 ? i : dy(s(i), t, r)
}
const fy = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2
  , hy = e => t => 1 - e(1 - t)
  , py = hi(.33, 1.53, .69, .99)
  , hd = hy(py)
  , my = fy(hd)
  , gy = e => (e *= 2) < 1 ? .5 * hd(e) : .5 * (2 - Math.pow(2, -10 * (e - 1)))
  , pd = e => 1 - Math.sin(Math.acos(e))
  , yy = hy(pd)
  , xy = fy(pd)
  , vy = e => /^0[^.\s]+$/u.test(e);
function GS(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || vy(e) : !0
}
const Ts = e => Math.round(e * 1e5) / 1e5
  , md = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function XS(e) {
    return e == null
}
const QS = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , gd = (e, t) => n => !!(typeof n == "string" && QS.test(n) && n.startsWith(e) || t && !XS(n) && Object.prototype.hasOwnProperty.call(n, t))
  , wy = (e, t, n) => r => {
    if (typeof r != "string")
        return r;
    const [s,i,o,a] = r.match(md);
    return {
        [e]: parseFloat(s),
        [t]: parseFloat(i),
        [n]: parseFloat(o),
        alpha: a !== void 0 ? parseFloat(a) : 1
    }
}
  , JS = e => sn(0, 255, e)
  , rl = {
    ...es,
    transform: e => Math.round(JS(e))
}
  , Kn = {
    test: gd("rgb", "red"),
    parse: wy("red", "green", "blue"),
    transform: ({red: e, green: t, blue: n, alpha: r=1}) => "rgba(" + rl.transform(e) + ", " + rl.transform(t) + ", " + rl.transform(n) + ", " + Ts(Js.transform(r)) + ")"
};
function ZS(e) {
    let t = ""
      , n = ""
      , r = ""
      , s = "";
    return e.length > 5 ? (t = e.substring(1, 3),
    n = e.substring(3, 5),
    r = e.substring(5, 7),
    s = e.substring(7, 9)) : (t = e.substring(1, 2),
    n = e.substring(2, 3),
    r = e.substring(3, 4),
    s = e.substring(4, 5),
    t += t,
    n += n,
    r += r,
    s += s),
    {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: s ? parseInt(s, 16) / 255 : 1
    }
}
const wu = {
    test: gd("#"),
    parse: ZS,
    transform: Kn.transform
}
  , Cr = {
    test: gd("hsl", "hue"),
    parse: wy("hue", "saturation", "lightness"),
    transform: ({hue: e, saturation: t, lightness: n, alpha: r=1}) => "hsla(" + Math.round(e) + ", " + Bt.transform(Ts(t)) + ", " + Bt.transform(Ts(n)) + ", " + Ts(Js.transform(r)) + ")"
}
  , Oe = {
    test: e => Kn.test(e) || wu.test(e) || Cr.test(e),
    parse: e => Kn.test(e) ? Kn.parse(e) : Cr.test(e) ? Cr.parse(e) : wu.parse(e),
    transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? Kn.transform(e) : Cr.transform(e)
}
  , eC = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function tC(e) {
    var t, n;
    return isNaN(e) && typeof e == "string" && (((t = e.match(md)) === null || t === void 0 ? void 0 : t.length) || 0) + (((n = e.match(eC)) === null || n === void 0 ? void 0 : n.length) || 0) > 0
}
const ky = "number"
  , by = "color"
  , nC = "var"
  , rC = "var("
  , Th = "${}"
  , sC = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ei(e) {
    const t = e.toString()
      , n = []
      , r = {
        color: [],
        number: [],
        var: []
    }
      , s = [];
    let i = 0;
    const a = t.replace(sC, l => (Oe.test(l) ? (r.color.push(i),
    s.push(by),
    n.push(Oe.parse(l))) : l.startsWith(rC) ? (r.var.push(i),
    s.push(nC),
    n.push(l)) : (r.number.push(i),
    s.push(ky),
    n.push(parseFloat(l))),
    ++i,
    Th)).split(Th);
    return {
        values: n,
        split: a,
        indexes: r,
        types: s
    }
}
function Sy(e) {
    return ei(e).values
}
function Cy(e) {
    const {split: t, types: n} = ei(e)
      , r = t.length;
    return s => {
        let i = "";
        for (let o = 0; o < r; o++)
            if (i += t[o],
            s[o] !== void 0) {
                const a = n[o];
                a === ky ? i += Ts(s[o]) : a === by ? i += Oe.transform(s[o]) : i += s[o]
            }
        return i
    }
}
const iC = e => typeof e == "number" ? 0 : e;
function oC(e) {
    const t = Sy(e);
    return Cy(e)(t.map(iC))
}
const _n = {
    test: tC,
    parse: Sy,
    createTransformer: Cy,
    getAnimatableNone: oC
}
  , aC = new Set(["brightness", "contrast", "saturate", "opacity"]);
function lC(e) {
    const [t,n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow")
        return e;
    const [r] = n.match(md) || [];
    if (!r)
        return e;
    const s = n.replace(r, "");
    let i = aC.has(t) ? 1 : 0;
    return r !== n && (i *= 100),
    t + "(" + i + s + ")"
}
const uC = /\b([a-z-]*)\(.*?\)/gu
  , ku = {
    ..._n,
    getAnimatableNone: e => {
        const t = e.match(uC);
        return t ? t.map(lC).join(" ") : e
    }
}
  , cC = {
    ...ed,
    color: Oe,
    backgroundColor: Oe,
    outlineColor: Oe,
    fill: Oe,
    stroke: Oe,
    borderColor: Oe,
    borderTopColor: Oe,
    borderRightColor: Oe,
    borderBottomColor: Oe,
    borderLeftColor: Oe,
    filter: ku,
    WebkitFilter: ku
}
  , yd = e => cC[e];
function Ny(e, t) {
    let n = yd(e);
    return n !== ku && (n = _n),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const dC = new Set(["auto", "none", "0"]);
function fC(e, t, n) {
    let r = 0, s;
    for (; r < e.length && !s; ) {
        const i = e[r];
        typeof i == "string" && !dC.has(i) && ei(i).values.length && (s = e[r]),
        r++
    }
    if (s && n)
        for (const i of t)
            e[i] = Ny(n, s)
}
const Ph = e => e === es || e === I
  , _h = (e, t) => parseFloat(e.split(", ")[t])
  , Rh = (e, t) => (n, {transform: r}) => {
    if (r === "none" || !r)
        return 0;
    const s = r.match(/^matrix3d\((.+)\)$/u);
    if (s)
        return _h(s[1], t);
    {
        const i = r.match(/^matrix\((.+)\)$/u);
        return i ? _h(i[1], e) : 0
    }
}
  , hC = new Set(["x", "y", "z"])
  , pC = Zr.filter(e => !hC.has(e));
function mC(e) {
    const t = [];
    return pC.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]),
        r.set(n.startsWith("scale") ? 1 : 0))
    }
    ),
    t
}
const Hr = {
    width: ({x: e}, {paddingLeft: t="0", paddingRight: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({y: e}, {paddingTop: t="0", paddingBottom: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {top: t}) => parseFloat(t),
    left: (e, {left: t}) => parseFloat(t),
    bottom: ({y: e}, {top: t}) => parseFloat(t) + (e.max - e.min),
    right: ({x: e}, {left: t}) => parseFloat(t) + (e.max - e.min),
    x: Rh(4, 13),
    y: Rh(5, 14)
};
Hr.translateX = Hr.x;
Hr.translateY = Hr.y;
const Xn = new Set;
let bu = !1
  , Su = !1;
function Ey() {
    if (Su) {
        const e = Array.from(Xn).filter(r => r.needsMeasurement)
          , t = new Set(e.map(r => r.element))
          , n = new Map;
        t.forEach(r => {
            const s = mC(r);
            s.length && (n.set(r, s),
            r.render())
        }
        ),
        e.forEach(r => r.measureInitialState()),
        t.forEach(r => {
            r.render();
            const s = n.get(r);
            s && s.forEach( ([i,o]) => {
                var a;
                (a = r.getValue(i)) === null || a === void 0 || a.set(o)
            }
            )
        }
        ),
        e.forEach(r => r.measureEndState()),
        e.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        }
        )
    }
    Su = !1,
    bu = !1,
    Xn.forEach(e => e.complete()),
    Xn.clear()
}
function jy() {
    Xn.forEach(e => {
        e.readKeyframes(),
        e.needsMeasurement && (Su = !0)
    }
    )
}
function gC() {
    jy(),
    Ey()
}
class xd {
    constructor(t, n, r, s, i, o=!1) {
        this.isComplete = !1,
        this.isAsync = !1,
        this.needsMeasurement = !1,
        this.isScheduled = !1,
        this.unresolvedKeyframes = [...t],
        this.onComplete = n,
        this.name = r,
        this.motionValue = s,
        this.element = i,
        this.isAsync = o
    }
    scheduleResolve() {
        this.isScheduled = !0,
        this.isAsync ? (Xn.add(this),
        bu || (bu = !0,
        ne.read(jy),
        ne.resolveKeyframes(Ey))) : (this.readKeyframes(),
        this.complete())
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, name: n, element: r, motionValue: s} = this;
        for (let i = 0; i < t.length; i++)
            if (t[i] === null)
                if (i === 0) {
                    const o = s == null ? void 0 : s.get()
                      , a = t[t.length - 1];
                    if (o !== void 0)
                        t[0] = o;
                    else if (r && n) {
                        const l = r.readValue(n, a);
                        l != null && (t[0] = l)
                    }
                    t[0] === void 0 && (t[0] = a),
                    s && o === void 0 && s.set(t[0])
                } else
                    t[i] = t[i - 1]
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete() {
        this.isComplete = !0,
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe),
        Xn.delete(this)
    }
    cancel() {
        this.isComplete || (this.isScheduled = !1,
        Xn.delete(this))
    }
    resume() {
        this.isComplete || this.scheduleResolve()
    }
}
const Ty = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e)
  , yC = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function xC(e) {
    const t = yC.exec(e);
    if (!t)
        return [, ];
    const [,n,r,s] = t;
    return [`--${n ?? r}`, s]
}
function Py(e, t, n=1) {
    const [r,s] = xC(e);
    if (!r)
        return;
    const i = window.getComputedStyle(t).getPropertyValue(r);
    if (i) {
        const o = i.trim();
        return Ty(o) ? parseFloat(o) : o
    }
    return Zc(s) ? Py(s, t, n + 1) : s
}
const _y = e => t => t.test(e)
  , vC = {
    test: e => e === "auto",
    parse: e => e
}
  , Ry = [es, I, Bt, cn, lS, aS, vC]
  , Ah = e => Ry.find(_y(e));
class Ay extends xd {
    constructor(t, n, r, s, i) {
        super(t, n, r, s, i, !0)
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, element: n, name: r} = this;
        if (!n || !n.current)
            return;
        super.readKeyframes();
        for (let l = 0; l < t.length; l++) {
            let u = t[l];
            if (typeof u == "string" && (u = u.trim(),
            Zc(u))) {
                const f = Py(u, n.current);
                f !== void 0 && (t[l] = f),
                l === t.length - 1 && (this.finalKeyframe = u)
            }
        }
        if (this.resolveNoneKeyframes(),
        !ly.has(r) || t.length !== 2)
            return;
        const [s,i] = t
          , o = Ah(s)
          , a = Ah(i);
        if (o !== a)
            if (Ph(o) && Ph(a))
                for (let l = 0; l < t.length; l++) {
                    const u = t[l];
                    typeof u == "string" && (t[l] = parseFloat(u))
                }
            else
                this.needsMeasurement = !0
    }
    resolveNoneKeyframes() {
        const {unresolvedKeyframes: t, name: n} = this
          , r = [];
        for (let s = 0; s < t.length; s++)
            GS(t[s]) && r.push(s);
        r.length && fC(t, r, n)
    }
    measureInitialState() {
        const {element: t, unresolvedKeyframes: n, name: r} = this;
        if (!t || !t.current)
            return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = Hr[r](t.measureViewportBox(), window.getComputedStyle(t.current)),
        n[0] = this.measuredOrigin;
        const s = n[n.length - 1];
        s !== void 0 && t.getValue(r, s).jump(s, !1)
    }
    measureEndState() {
        var t;
        const {element: n, name: r, unresolvedKeyframes: s} = this;
        if (!n || !n.current)
            return;
        const i = n.getValue(r);
        i && i.jump(this.measuredOrigin, !1);
        const o = s.length - 1
          , a = s[o];
        s[o] = Hr[r](n.measureViewportBox(), window.getComputedStyle(n.current)),
        a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a),
        !((t = this.removedTransforms) === null || t === void 0) && t.length && this.removedTransforms.forEach( ([l,u]) => {
            n.getValue(l).set(u)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
const Dh = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (_n.test(e) || e === "0") && !e.startsWith("url("));
function wC(e) {
    const t = e[0];
    if (e.length === 1)
        return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t)
            return !0
}
function kC(e, t, n, r) {
    const s = e[0];
    if (s === null)
        return !1;
    if (t === "display" || t === "visibility")
        return !0;
    const i = e[e.length - 1]
      , o = Dh(s, t)
      , a = Dh(i, t);
    return !o || !a ? !1 : wC(e) || (n === "spring" || ad(n)) && r
}
const bC = e => e !== null;
function ma(e, {repeat: t, repeatType: n="loop"}, r) {
    const s = e.filter(bC)
      , i = t && n !== "loop" && t % 2 === 1 ? 0 : s.length - 1;
    return !i || r === void 0 ? s[i] : r
}
const SC = 40;
class Dy {
    constructor({autoplay: t=!0, delay: n=0, type: r="keyframes", repeat: s=0, repeatDelay: i=0, repeatType: o="loop", ...a}) {
        this.isStopped = !1,
        this.hasAttemptedResolve = !1,
        this.createdAt = zt.now(),
        this.options = {
            autoplay: t,
            delay: n,
            type: r,
            repeat: s,
            repeatDelay: i,
            repeatType: o,
            ...a
        },
        this.updateFinishedPromise()
    }
    calcStartTime() {
        return this.resolvedAt ? this.resolvedAt - this.createdAt > SC ? this.resolvedAt : this.createdAt : this.createdAt
    }
    get resolved() {
        return !this._resolved && !this.hasAttemptedResolve && gC(),
        this._resolved
    }
    onKeyframesResolved(t, n) {
        this.resolvedAt = zt.now(),
        this.hasAttemptedResolve = !0;
        const {name: r, type: s, velocity: i, delay: o, onComplete: a, onUpdate: l, isGenerator: u} = this.options;
        if (!u && !kC(t, r, s, i))
            if (o)
                this.options.duration = 0;
            else {
                l && l(ma(t, this.options, n)),
                a && a(),
                this.resolveFinishedPromise();
                return
            }
        const f = this.initPlayback(t, n);
        f !== !1 && (this._resolved = {
            keyframes: t,
            finalKeyframe: n,
            ...f
        },
        this.onPostResolved())
    }
    onPostResolved() {}
    then(t, n) {
        return this.currentFinishedPromise.then(t, n)
    }
    flatten() {
        this.options.type = "keyframes",
        this.options.ease = "linear"
    }
    updateFinishedPromise() {
        this.currentFinishedPromise = new Promise(t => {
            this.resolveFinishedPromise = t
        }
        )
    }
}
const ae = (e, t, n) => e + (t - e) * n;
function sl(e, t, n) {
    return n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
function CC({hue: e, saturation: t, lightness: n, alpha: r}) {
    e /= 360,
    t /= 100,
    n /= 100;
    let s = 0
      , i = 0
      , o = 0;
    if (!t)
        s = i = o = n;
    else {
        const a = n < .5 ? n * (1 + t) : n + t - n * t
          , l = 2 * n - a;
        s = sl(l, a, e + 1 / 3),
        i = sl(l, a, e),
        o = sl(l, a, e - 1 / 3)
    }
    return {
        red: Math.round(s * 255),
        green: Math.round(i * 255),
        blue: Math.round(o * 255),
        alpha: r
    }
}
function Vo(e, t) {
    return n => n > 0 ? t : e
}
const il = (e, t, n) => {
    const r = e * e
      , s = n * (t * t - r) + r;
    return s < 0 ? 0 : Math.sqrt(s)
}
  , NC = [wu, Kn, Cr]
  , EC = e => NC.find(t => t.test(e));
function Mh(e) {
    const t = EC(e);
    if (!t)
        return !1;
    let n = t.parse(e);
    return t === Cr && (n = CC(n)),
    n
}
const Lh = (e, t) => {
    const n = Mh(e)
      , r = Mh(t);
    if (!n || !r)
        return Vo(e, t);
    const s = {
        ...n
    };
    return i => (s.red = il(n.red, r.red, i),
    s.green = il(n.green, r.green, i),
    s.blue = il(n.blue, r.blue, i),
    s.alpha = ae(n.alpha, r.alpha, i),
    Kn.transform(s))
}
  , jC = (e, t) => n => t(e(n))
  , pi = (...e) => e.reduce(jC)
  , Cu = new Set(["none", "hidden"]);
function TC(e, t) {
    return Cu.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}
function PC(e, t) {
    return n => ae(e, t, n)
}
function vd(e) {
    return typeof e == "number" ? PC : typeof e == "string" ? Zc(e) ? Vo : Oe.test(e) ? Lh : AC : Array.isArray(e) ? My : typeof e == "object" ? Oe.test(e) ? Lh : _C : Vo
}
function My(e, t) {
    const n = [...e]
      , r = n.length
      , s = e.map( (i, o) => vd(i)(i, t[o]));
    return i => {
        for (let o = 0; o < r; o++)
            n[o] = s[o](i);
        return n
    }
}
function _C(e, t) {
    const n = {
        ...e,
        ...t
    }
      , r = {};
    for (const s in n)
        e[s] !== void 0 && t[s] !== void 0 && (r[s] = vd(e[s])(e[s], t[s]));
    return s => {
        for (const i in r)
            n[i] = r[i](s);
        return n
    }
}
function RC(e, t) {
    var n;
    const r = []
      , s = {
        color: 0,
        var: 0,
        number: 0
    };
    for (let i = 0; i < t.values.length; i++) {
        const o = t.types[i]
          , a = e.indexes[o][s[o]]
          , l = (n = e.values[a]) !== null && n !== void 0 ? n : 0;
        r[i] = l,
        s[o]++
    }
    return r
}
const AC = (e, t) => {
    const n = _n.createTransformer(t)
      , r = ei(e)
      , s = ei(t);
    return r.indexes.var.length === s.indexes.var.length && r.indexes.color.length === s.indexes.color.length && r.indexes.number.length >= s.indexes.number.length ? Cu.has(e) && !s.values.length || Cu.has(t) && !r.values.length ? TC(e, t) : pi(My(RC(r, s), s.values), n) : Vo(e, t)
}
;
function Ly(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number" ? ae(e, t, n) : vd(e)(e, t)
}
const DC = 5;
function Oy(e, t, n) {
    const r = Math.max(t - DC, 0);
    return uy(n - e(r), t - r)
}
const ce = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
}
  , ol = .001;
function MC({duration: e=ce.duration, bounce: t=ce.bounce, velocity: n=ce.velocity, mass: r=ce.mass}) {
    let s, i, o = 1 - t;
    o = sn(ce.minDamping, ce.maxDamping, o),
    e = sn(ce.minDuration, ce.maxDuration, Zt(e)),
    o < 1 ? (s = u => {
        const f = u * o
          , d = f * e
          , h = f - n
          , y = Nu(u, o)
          , x = Math.exp(-d);
        return ol - h / y * x
    }
    ,
    i = u => {
        const d = u * o * e
          , h = d * n + n
          , y = Math.pow(o, 2) * Math.pow(u, 2) * e
          , x = Math.exp(-d)
          , g = Nu(Math.pow(u, 2), o);
        return (-s(u) + ol > 0 ? -1 : 1) * ((h - y) * x) / g
    }
    ) : (s = u => {
        const f = Math.exp(-u * e)
          , d = (u - n) * e + 1;
        return -ol + f * d
    }
    ,
    i = u => {
        const f = Math.exp(-u * e)
          , d = (n - u) * (e * e);
        return f * d
    }
    );
    const a = 5 / e
      , l = OC(s, i, a);
    if (e = Jt(e),
    isNaN(l))
        return {
            stiffness: ce.stiffness,
            damping: ce.damping,
            duration: e
        };
    {
        const u = Math.pow(l, 2) * r;
        return {
            stiffness: u,
            damping: o * 2 * Math.sqrt(r * u),
            duration: e
        }
    }
}
const LC = 12;
function OC(e, t, n) {
    let r = n;
    for (let s = 1; s < LC; s++)
        r = r - e(r) / t(r);
    return r
}
function Nu(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const VC = ["duration", "bounce"]
  , IC = ["stiffness", "damping", "mass"];
function Oh(e, t) {
    return t.some(n => e[n] !== void 0)
}
function FC(e) {
    let t = {
        velocity: ce.velocity,
        stiffness: ce.stiffness,
        damping: ce.damping,
        mass: ce.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!Oh(e, IC) && Oh(e, VC))
        if (e.visualDuration) {
            const n = e.visualDuration
              , r = 2 * Math.PI / (n * 1.2)
              , s = r * r
              , i = 2 * sn(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(s);
            t = {
                ...t,
                mass: ce.mass,
                stiffness: s,
                damping: i
            }
        } else {
            const n = MC(e);
            t = {
                ...t,
                ...n,
                mass: ce.mass
            },
            t.isResolvedFromDuration = !0
        }
    return t
}
function Vy(e=ce.visualDuration, t=ce.bounce) {
    const n = typeof e != "object" ? {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    } : e;
    let {restSpeed: r, restDelta: s} = n;
    const i = n.keyframes[0]
      , o = n.keyframes[n.keyframes.length - 1]
      , a = {
        done: !1,
        value: i
    }
      , {stiffness: l, damping: u, mass: f, duration: d, velocity: h, isResolvedFromDuration: y} = FC({
        ...n,
        velocity: -Zt(n.velocity || 0)
    })
      , x = h || 0
      , g = u / (2 * Math.sqrt(l * f))
      , k = o - i
      , p = Zt(Math.sqrt(l / f))
      , m = Math.abs(k) < 5;
    r || (r = m ? ce.restSpeed.granular : ce.restSpeed.default),
    s || (s = m ? ce.restDelta.granular : ce.restDelta.default);
    let v;
    if (g < 1) {
        const S = Nu(p, g);
        v = N => {
            const j = Math.exp(-g * p * N);
            return o - j * ((x + g * p * k) / S * Math.sin(S * N) + k * Math.cos(S * N))
        }
    } else if (g === 1)
        v = S => o - Math.exp(-p * S) * (k + (x + p * k) * S);
    else {
        const S = p * Math.sqrt(g * g - 1);
        v = N => {
            const j = Math.exp(-g * p * N)
              , E = Math.min(S * N, 300);
            return o - j * ((x + g * p * k) * Math.sinh(E) + S * k * Math.cosh(E)) / S
        }
    }
    const w = {
        calculatedDuration: y && d || null,
        next: S => {
            const N = v(S);
            if (y)
                a.done = S >= d;
            else {
                let j = 0;
                g < 1 && (j = S === 0 ? Jt(x) : Oy(v, S, N));
                const E = Math.abs(j) <= r
                  , F = Math.abs(o - N) <= s;
                a.done = E && F
            }
            return a.value = a.done ? o : N,
            a
        }
        ,
        toString: () => {
            const S = Math.min(ty(w), yu)
              , N = ny(j => w.next(S * j).value, S, 30);
            return S + "ms " + N
        }
    };
    return w
}
function Vh({keyframes: e, velocity: t=0, power: n=.8, timeConstant: r=325, bounceDamping: s=10, bounceStiffness: i=500, modifyTarget: o, min: a, max: l, restDelta: u=.5, restSpeed: f}) {
    const d = e[0]
      , h = {
        done: !1,
        value: d
    }
      , y = E => a !== void 0 && E < a || l !== void 0 && E > l
      , x = E => a === void 0 ? l : l === void 0 || Math.abs(a - E) < Math.abs(l - E) ? a : l;
    let g = n * t;
    const k = d + g
      , p = o === void 0 ? k : o(k);
    p !== k && (g = p - d);
    const m = E => -g * Math.exp(-E / r)
      , v = E => p + m(E)
      , w = E => {
        const F = m(E)
          , M = v(E);
        h.done = Math.abs(F) <= u,
        h.value = h.done ? p : M
    }
    ;
    let S, N;
    const j = E => {
        y(h.value) && (S = E,
        N = Vy({
            keyframes: [h.value, x(h.value)],
            velocity: Oy(v, E, h.value),
            damping: s,
            stiffness: i,
            restDelta: u,
            restSpeed: f
        }))
    }
    ;
    return j(0),
    {
        calculatedDuration: null,
        next: E => {
            let F = !1;
            return !N && S === void 0 && (F = !0,
            w(E),
            j(E)),
            S !== void 0 && E >= S ? N.next(E - S) : (!F && w(E),
            h)
        }
    }
}
const BC = hi(.42, 0, 1, 1)
  , zC = hi(0, 0, .58, 1)
  , Iy = hi(.42, 0, .58, 1)
  , UC = e => Array.isArray(e) && typeof e[0] != "number"
  , $C = {
    linear: ot,
    easeIn: BC,
    easeInOut: Iy,
    easeOut: zC,
    circIn: pd,
    circInOut: xy,
    circOut: yy,
    backIn: hd,
    backInOut: my,
    backOut: py,
    anticipate: gy
}
  , Ih = e => {
    if (ld(e)) {
        Lg(e.length === 4);
        const [t,n,r,s] = e;
        return hi(t, n, r, s)
    } else if (typeof e == "string")
        return $C[e];
    return e
}
;
function HC(e, t, n) {
    const r = []
      , s = n || Ly
      , i = e.length - 1;
    for (let o = 0; o < i; o++) {
        let a = s(e[o], e[o + 1]);
        if (t) {
            const l = Array.isArray(t) ? t[o] || ot : t;
            a = pi(l, a)
        }
        r.push(a)
    }
    return r
}
function WC(e, t, {clamp: n=!0, ease: r, mixer: s}={}) {
    const i = e.length;
    if (Lg(i === t.length),
    i === 1)
        return () => t[0];
    if (i === 2 && t[0] === t[1])
        return () => t[1];
    const o = e[0] === e[1];
    e[0] > e[i - 1] && (e = [...e].reverse(),
    t = [...t].reverse());
    const a = HC(t, r, s)
      , l = a.length
      , u = f => {
        if (o && f < e[0])
            return t[0];
        let d = 0;
        if (l > 1)
            for (; d < e.length - 2 && !(f < e[d + 1]); d++)
                ;
        const h = Ur(e[d], e[d + 1], f);
        return a[d](h)
    }
    ;
    return n ? f => u(sn(e[0], e[i - 1], f)) : u
}
function KC(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const s = Ur(0, t, r);
        e.push(ae(n, 1, s))
    }
}
function qC(e) {
    const t = [0];
    return KC(t, e.length - 1),
    t
}
function YC(e, t) {
    return e.map(n => n * t)
}
function GC(e, t) {
    return e.map( () => t || Iy).splice(0, e.length - 1)
}
function Io({duration: e=300, keyframes: t, times: n, ease: r="easeInOut"}) {
    const s = UC(r) ? r.map(Ih) : Ih(r)
      , i = {
        done: !1,
        value: t[0]
    }
      , o = YC(n && n.length === t.length ? n : qC(t), e)
      , a = WC(o, t, {
        ease: Array.isArray(s) ? s : GC(t, s)
    });
    return {
        calculatedDuration: e,
        next: l => (i.value = a(l),
        i.done = l >= e,
        i)
    }
}
const XC = e => {
    const t = ({timestamp: n}) => e(n);
    return {
        start: () => ne.update(t, !0),
        stop: () => Pn(t),
        now: () => _e.isProcessing ? _e.timestamp : zt.now()
    }
}
  , QC = {
    decay: Vh,
    inertia: Vh,
    tween: Io,
    keyframes: Io,
    spring: Vy
}
  , JC = e => e / 100;
class wd extends Dy {
    constructor(t) {
        super(t),
        this.holdTime = null,
        this.cancelTime = null,
        this.currentTime = 0,
        this.playbackSpeed = 1,
        this.pendingPlayState = "running",
        this.startTime = null,
        this.state = "idle",
        this.stop = () => {
            if (this.resolver.cancel(),
            this.isStopped = !0,
            this.state === "idle")
                return;
            this.teardown();
            const {onStop: l} = this.options;
            l && l()
        }
        ;
        const {name: n, motionValue: r, element: s, keyframes: i} = this.options
          , o = (s == null ? void 0 : s.KeyframeResolver) || xd
          , a = (l, u) => this.onKeyframesResolved(l, u);
        this.resolver = new o(i,a,n,r,s),
        this.resolver.scheduleResolve()
    }
    flatten() {
        super.flatten(),
        this._resolved && Object.assign(this._resolved, this.initPlayback(this._resolved.keyframes))
    }
    initPlayback(t) {
        const {type: n="keyframes", repeat: r=0, repeatDelay: s=0, repeatType: i, velocity: o=0} = this.options
          , a = ad(n) ? n : QC[n] || Io;
        let l, u;
        a !== Io && typeof t[0] != "number" && (l = pi(JC, Ly(t[0], t[1])),
        t = [0, 100]);
        const f = a({
            ...this.options,
            keyframes: t
        });
        i === "mirror" && (u = a({
            ...this.options,
            keyframes: [...t].reverse(),
            velocity: -o
        })),
        f.calculatedDuration === null && (f.calculatedDuration = ty(f));
        const {calculatedDuration: d} = f
          , h = d + s
          , y = h * (r + 1) - s;
        return {
            generator: f,
            mirroredGenerator: u,
            mapPercentToKeyframes: l,
            calculatedDuration: d,
            resolvedDuration: h,
            totalDuration: y
        }
    }
    onPostResolved() {
        const {autoplay: t=!0} = this.options;
        this.play(),
        this.pendingPlayState === "paused" || !t ? this.pause() : this.state = this.pendingPlayState
    }
    tick(t, n=!1) {
        const {resolved: r} = this;
        if (!r) {
            const {keyframes: E} = this.options;
            return {
                done: !0,
                value: E[E.length - 1]
            }
        }
        const {finalKeyframe: s, generator: i, mirroredGenerator: o, mapPercentToKeyframes: a, keyframes: l, calculatedDuration: u, totalDuration: f, resolvedDuration: d} = r;
        if (this.startTime === null)
            return i.next(0);
        const {delay: h, repeat: y, repeatType: x, repeatDelay: g, onUpdate: k} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - f / this.speed, this.startTime)),
        n ? this.currentTime = t : this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = Math.round(t - this.startTime) * this.speed;
        const p = this.currentTime - h * (this.speed >= 0 ? 1 : -1)
          , m = this.speed >= 0 ? p < 0 : p > f;
        this.currentTime = Math.max(p, 0),
        this.state === "finished" && this.holdTime === null && (this.currentTime = f);
        let v = this.currentTime
          , w = i;
        if (y) {
            const E = Math.min(this.currentTime, f) / d;
            let F = Math.floor(E)
              , M = E % 1;
            !M && E >= 1 && (M = 1),
            M === 1 && F--,
            F = Math.min(F, y + 1),
            !!(F % 2) && (x === "reverse" ? (M = 1 - M,
            g && (M -= g / d)) : x === "mirror" && (w = o)),
            v = sn(0, 1, M) * d
        }
        const S = m ? {
            done: !1,
            value: l[0]
        } : w.next(v);
        a && (S.value = a(S.value));
        let {done: N} = S;
        !m && u !== null && (N = this.speed >= 0 ? this.currentTime >= f : this.currentTime <= 0);
        const j = this.holdTime === null && (this.state === "finished" || this.state === "running" && N);
        return j && s !== void 0 && (S.value = ma(l, this.options, s)),
        k && k(S.value),
        j && this.finish(),
        S
    }
    get duration() {
        const {resolved: t} = this;
        return t ? Zt(t.calculatedDuration) : 0
    }
    get time() {
        return Zt(this.currentTime)
    }
    set time(t) {
        t = Jt(t),
        this.currentTime = t,
        this.holdTime !== null || this.speed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.speed)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(t) {
        const n = this.playbackSpeed !== t;
        this.playbackSpeed = t,
        n && (this.time = Zt(this.currentTime))
    }
    play() {
        if (this.resolver.isScheduled || this.resolver.resume(),
        !this._resolved) {
            this.pendingPlayState = "running";
            return
        }
        if (this.isStopped)
            return;
        const {driver: t=XC, onPlay: n, startTime: r} = this.options;
        this.driver || (this.driver = t(i => this.tick(i))),
        n && n();
        const s = this.driver.now();
        this.holdTime !== null ? this.startTime = s - this.holdTime : this.startTime ? this.state === "finished" && (this.startTime = s) : this.startTime = r ?? this.calcStartTime(),
        this.state === "finished" && this.updateFinishedPromise(),
        this.cancelTime = this.startTime,
        this.holdTime = null,
        this.state = "running",
        this.driver.start()
    }
    pause() {
        var t;
        if (!this._resolved) {
            this.pendingPlayState = "paused";
            return
        }
        this.state = "paused",
        this.holdTime = (t = this.currentTime) !== null && t !== void 0 ? t : 0
    }
    complete() {
        this.state !== "running" && this.play(),
        this.pendingPlayState = this.state = "finished",
        this.holdTime = null
    }
    finish() {
        this.teardown(),
        this.state = "finished";
        const {onComplete: t} = this.options;
        t && t()
    }
    cancel() {
        this.cancelTime !== null && this.tick(this.cancelTime),
        this.teardown(),
        this.updateFinishedPromise()
    }
    teardown() {
        this.state = "idle",
        this.stopDriver(),
        this.resolveFinishedPromise(),
        this.updateFinishedPromise(),
        this.startTime = this.cancelTime = null,
        this.resolver.cancel()
    }
    stopDriver() {
        this.driver && (this.driver.stop(),
        this.driver = void 0)
    }
    sample(t) {
        return this.startTime = 0,
        this.tick(t, !0)
    }
}
const ZC = new Set(["opacity", "clipPath", "filter", "transform"]);
function eN(e, t, n, {delay: r=0, duration: s=300, repeat: i=0, repeatType: o="loop", ease: a="easeInOut", times: l}={}) {
    const u = {
        [t]: n
    };
    l && (u.offset = l);
    const f = sy(a, s);
    return Array.isArray(f) && (u.easing = f),
    e.animate(u, {
        delay: r,
        duration: s,
        easing: Array.isArray(f) ? "linear" : f,
        fill: "both",
        iterations: i + 1,
        direction: o === "reverse" ? "alternate" : "normal"
    })
}
const tN = Kc( () => Object.hasOwnProperty.call(Element.prototype, "animate"))
  , Fo = 10
  , nN = 2e4;
function rN(e) {
    return ad(e.type) || e.type === "spring" || !ry(e.ease)
}
function sN(e, t) {
    const n = new wd({
        ...t,
        keyframes: e,
        repeat: 0,
        delay: 0,
        isGenerator: !0
    });
    let r = {
        done: !1,
        value: e[0]
    };
    const s = [];
    let i = 0;
    for (; !r.done && i < nN; )
        r = n.sample(i),
        s.push(r.value),
        i += Fo;
    return {
        times: void 0,
        keyframes: s,
        duration: i - Fo,
        ease: "linear"
    }
}
const Fy = {
    anticipate: gy,
    backInOut: my,
    circInOut: xy
};
function iN(e) {
    return e in Fy
}
class Fh extends Dy {
    constructor(t) {
        super(t);
        const {name: n, motionValue: r, element: s, keyframes: i} = this.options;
        this.resolver = new Ay(i, (o, a) => this.onKeyframesResolved(o, a),n,r,s),
        this.resolver.scheduleResolve()
    }
    initPlayback(t, n) {
        let {duration: r=300, times: s, ease: i, type: o, motionValue: a, name: l, startTime: u} = this.options;
        if (!a.owner || !a.owner.current)
            return !1;
        if (typeof i == "string" && Oo() && iN(i) && (i = Fy[i]),
        rN(this.options)) {
            const {onComplete: d, onUpdate: h, motionValue: y, element: x, ...g} = this.options
              , k = sN(t, g);
            t = k.keyframes,
            t.length === 1 && (t[1] = t[0]),
            r = k.duration,
            s = k.times,
            i = k.ease,
            o = "keyframes"
        }
        const f = eN(a.owner.current, l, t, {
            ...this.options,
            duration: r,
            times: s,
            ease: i
        });
        return f.startTime = u ?? this.calcStartTime(),
        this.pendingTimeline ? (Sh(f, this.pendingTimeline),
        this.pendingTimeline = void 0) : f.onfinish = () => {
            const {onComplete: d} = this.options;
            a.set(ma(t, this.options, n)),
            d && d(),
            this.cancel(),
            this.resolveFinishedPromise()
        }
        ,
        {
            animation: f,
            duration: r,
            times: s,
            type: o,
            ease: i,
            keyframes: t
        }
    }
    get duration() {
        const {resolved: t} = this;
        if (!t)
            return 0;
        const {duration: n} = t;
        return Zt(n)
    }
    get time() {
        const {resolved: t} = this;
        if (!t)
            return 0;
        const {animation: n} = t;
        return Zt(n.currentTime || 0)
    }
    set time(t) {
        const {resolved: n} = this;
        if (!n)
            return;
        const {animation: r} = n;
        r.currentTime = Jt(t)
    }
    get speed() {
        const {resolved: t} = this;
        if (!t)
            return 1;
        const {animation: n} = t;
        return n.playbackRate
    }
    set speed(t) {
        const {resolved: n} = this;
        if (!n)
            return;
        const {animation: r} = n;
        r.playbackRate = t
    }
    get state() {
        const {resolved: t} = this;
        if (!t)
            return "idle";
        const {animation: n} = t;
        return n.playState
    }
    get startTime() {
        const {resolved: t} = this;
        if (!t)
            return null;
        const {animation: n} = t;
        return n.startTime
    }
    attachTimeline(t) {
        if (!this._resolved)
            this.pendingTimeline = t;
        else {
            const {resolved: n} = this;
            if (!n)
                return ot;
            const {animation: r} = n;
            Sh(r, t)
        }
        return ot
    }
    play() {
        if (this.isStopped)
            return;
        const {resolved: t} = this;
        if (!t)
            return;
        const {animation: n} = t;
        n.playState === "finished" && this.updateFinishedPromise(),
        n.play()
    }
    pause() {
        const {resolved: t} = this;
        if (!t)
            return;
        const {animation: n} = t;
        n.pause()
    }
    stop() {
        if (this.resolver.cancel(),
        this.isStopped = !0,
        this.state === "idle")
            return;
        this.resolveFinishedPromise(),
        this.updateFinishedPromise();
        const {resolved: t} = this;
        if (!t)
            return;
        const {animation: n, keyframes: r, duration: s, type: i, ease: o, times: a} = t;
        if (n.playState === "idle" || n.playState === "finished")
            return;
        if (this.time) {
            const {motionValue: u, onUpdate: f, onComplete: d, element: h, ...y} = this.options
              , x = new wd({
                ...y,
                keyframes: r,
                duration: s,
                type: i,
                ease: o,
                times: a,
                isGenerator: !0
            })
              , g = Jt(this.time);
            u.setWithVelocity(x.sample(g - Fo).value, x.sample(g).value, Fo)
        }
        const {onStop: l} = this.options;
        l && l(),
        this.cancel()
    }
    complete() {
        const {resolved: t} = this;
        t && t.animation.finish()
    }
    cancel() {
        const {resolved: t} = this;
        t && t.animation.cancel()
    }
    static supports(t) {
        const {motionValue: n, name: r, repeatDelay: s, repeatType: i, damping: o, type: a} = t;
        if (!n || !n.owner || !(n.owner.current instanceof HTMLElement))
            return !1;
        const {onUpdate: l, transformTemplate: u} = n.owner.getProps();
        return tN() && r && ZC.has(r) && !l && !u && !s && i !== "mirror" && o !== 0 && a !== "inertia"
    }
}
const oN = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , aN = e => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , lN = {
    type: "keyframes",
    duration: .8
}
  , uN = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , cN = (e, {keyframes: t}) => t.length > 2 ? lN : ir.has(e) ? e.startsWith("scale") ? aN(t[1]) : oN : uN;
function dN({when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: s, repeat: i, repeatType: o, repeatDelay: a, from: l, elapsed: u, ...f}) {
    return !!Object.keys(f).length
}
const kd = (e, t, n, r={}, s, i) => o => {
    const a = od(r, e) || {}
      , l = a.delay || r.delay || 0;
    let {elapsed: u=0} = r;
    u = u - Jt(l);
    let f = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...a,
        delay: -u,
        onUpdate: h => {
            t.set(h),
            a.onUpdate && a.onUpdate(h)
        }
        ,
        onComplete: () => {
            o(),
            a.onComplete && a.onComplete()
        }
        ,
        name: e,
        motionValue: t,
        element: i ? void 0 : s
    };
    dN(a) || (f = {
        ...f,
        ...cN(e, f)
    }),
    f.duration && (f.duration = Jt(f.duration)),
    f.repeatDelay && (f.repeatDelay = Jt(f.repeatDelay)),
    f.from !== void 0 && (f.keyframes[0] = f.from);
    let d = !1;
    if ((f.type === !1 || f.duration === 0 && !f.repeatDelay) && (f.duration = 0,
    f.delay === 0 && (d = !0)),
    d && !i && t.get() !== void 0) {
        const h = ma(f.keyframes, a);
        if (h !== void 0)
            return ne.update( () => {
                f.onUpdate(h),
                f.onComplete()
            }
            ),
            new _S([])
    }
    return !i && Fh.supports(f) ? new Fh(f) : new wd(f)
}
;
function fN({protectedKeys: e, needsAnimating: t}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1,
    r
}
function By(e, t, {delay: n=0, transitionOverride: r, type: s}={}) {
    var i;
    let {transition: o=e.getDefaultTransition(), transitionEnd: a, ...l} = t;
    r && (o = r);
    const u = []
      , f = s && e.animationState && e.animationState.getState()[s];
    for (const d in l) {
        const h = e.getValue(d, (i = e.latestValues[d]) !== null && i !== void 0 ? i : null)
          , y = l[d];
        if (y === void 0 || f && fN(f, d))
            continue;
        const x = {
            delay: n,
            ...od(o || {}, d)
        };
        let g = !1;
        if (window.MotionHandoffAnimation) {
            const p = cy(e);
            if (p) {
                const m = window.MotionHandoffAnimation(p, d, ne);
                m !== null && (x.startTime = m,
                g = !0)
            }
        }
        vu(e, d),
        h.start(kd(d, h, y, e.shouldReduceMotion && ly.has(d) ? {
            type: !1
        } : x, e, g));
        const k = h.animation;
        k && u.push(k)
    }
    return a && Promise.all(u).then( () => {
        ne.update( () => {
            a && HS(e, a)
        }
        )
    }
    ),
    u
}
function Eu(e, t, n={}) {
    var r;
    const s = pa(e, t, n.type === "exit" ? (r = e.presenceContext) === null || r === void 0 ? void 0 : r.custom : void 0);
    let {transition: i=e.getDefaultTransition() || {}} = s || {};
    n.transitionOverride && (i = n.transitionOverride);
    const o = s ? () => Promise.all(By(e, s, n)) : () => Promise.resolve()
      , a = e.variantChildren && e.variantChildren.size ? (u=0) => {
        const {delayChildren: f=0, staggerChildren: d, staggerDirection: h} = i;
        return hN(e, t, f + u, d, h, n)
    }
    : () => Promise.resolve()
      , {when: l} = i;
    if (l) {
        const [u,f] = l === "beforeChildren" ? [o, a] : [a, o];
        return u().then( () => f())
    } else
        return Promise.all([o(), a(n.delay)])
}
function hN(e, t, n=0, r=0, s=1, i) {
    const o = []
      , a = (e.variantChildren.size - 1) * r
      , l = s === 1 ? (u=0) => u * r : (u=0) => a - u * r;
    return Array.from(e.variantChildren).sort(pN).forEach( (u, f) => {
        u.notify("AnimationStart", t),
        o.push(Eu(u, t, {
            ...i,
            delay: n + l(f)
        }).then( () => u.notify("AnimationComplete", t)))
    }
    ),
    Promise.all(o)
}
function pN(e, t) {
    return e.sortNodePosition(t)
}
function mN(e, t, n={}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const s = t.map(i => Eu(e, i, n));
        r = Promise.all(s)
    } else if (typeof t == "string")
        r = Eu(e, t, n);
    else {
        const s = typeof t == "function" ? pa(e, t, n.custom) : t;
        r = Promise.all(By(e, s, n))
    }
    return r.then( () => {
        e.notify("AnimationComplete", t)
    }
    )
}
const gN = Yc.length;
function zy(e) {
    if (!e)
        return;
    if (!e.isControllingVariants) {
        const n = e.parent ? zy(e.parent) || {} : {};
        return e.props.initial !== void 0 && (n.initial = e.props.initial),
        n
    }
    const t = {};
    for (let n = 0; n < gN; n++) {
        const r = Yc[n]
          , s = e.props[r];
        (Qs(s) || s === !1) && (t[r] = s)
    }
    return t
}
const yN = [...qc].reverse()
  , xN = qc.length;
function vN(e) {
    return t => Promise.all(t.map( ({animation: n, options: r}) => mN(e, n, r)))
}
function wN(e) {
    let t = vN(e)
      , n = Bh()
      , r = !0;
    const s = l => (u, f) => {
        var d;
        const h = pa(e, f, l === "exit" ? (d = e.presenceContext) === null || d === void 0 ? void 0 : d.custom : void 0);
        if (h) {
            const {transition: y, transitionEnd: x, ...g} = h;
            u = {
                ...u,
                ...g,
                ...x
            }
        }
        return u
    }
    ;
    function i(l) {
        t = l(e)
    }
    function o(l) {
        const {props: u} = e
          , f = zy(e.parent) || {}
          , d = []
          , h = new Set;
        let y = {}
          , x = 1 / 0;
        for (let k = 0; k < xN; k++) {
            const p = yN[k]
              , m = n[p]
              , v = u[p] !== void 0 ? u[p] : f[p]
              , w = Qs(v)
              , S = p === l ? m.isActive : null;
            S === !1 && (x = k);
            let N = v === f[p] && v !== u[p] && w;
            if (N && r && e.manuallyAnimateOnMount && (N = !1),
            m.protectedKeys = {
                ...y
            },
            !m.isActive && S === null || !v && !m.prevProp || fa(v) || typeof v == "boolean")
                continue;
            const j = kN(m.prevProp, v);
            let E = j || p === l && m.isActive && !N && w || k > x && w
              , F = !1;
            const M = Array.isArray(v) ? v : [v];
            let G = M.reduce(s(p), {});
            S === !1 && (G = {});
            const {prevResolvedValues: be={}} = m
              , fe = {
                ...be,
                ...G
            }
              , he = z => {
                E = !0,
                h.has(z) && (F = !0,
                h.delete(z)),
                m.needsAnimating[z] = !0;
                const P = e.getValue(z);
                P && (P.liveStyle = !1)
            }
            ;
            for (const z in fe) {
                const P = G[z]
                  , L = be[z];
                if (y.hasOwnProperty(z))
                    continue;
                let R = !1;
                gu(P) && gu(L) ? R = !ey(P, L) : R = P !== L,
                R ? P != null ? he(z) : h.add(z) : P !== void 0 && h.has(z) ? he(z) : m.protectedKeys[z] = !0
            }
            m.prevProp = v,
            m.prevResolvedValues = G,
            m.isActive && (y = {
                ...y,
                ...G
            }),
            r && e.blockInitialAnimation && (E = !1),
            E && (!(N && j) || F) && d.push(...M.map(z => ({
                animation: z,
                options: {
                    type: p
                }
            })))
        }
        if (h.size) {
            const k = {};
            h.forEach(p => {
                const m = e.getBaseTarget(p)
                  , v = e.getValue(p);
                v && (v.liveStyle = !0),
                k[p] = m ?? null
            }
            ),
            d.push({
                animation: k
            })
        }
        let g = !!d.length;
        return r && (u.initial === !1 || u.initial === u.animate) && !e.manuallyAnimateOnMount && (g = !1),
        r = !1,
        g ? t(d) : Promise.resolve()
    }
    function a(l, u) {
        var f;
        if (n[l].isActive === u)
            return Promise.resolve();
        (f = e.variantChildren) === null || f === void 0 || f.forEach(h => {
            var y;
            return (y = h.animationState) === null || y === void 0 ? void 0 : y.setActive(l, u)
        }
        ),
        n[l].isActive = u;
        const d = o(l);
        for (const h in n)
            n[h].protectedKeys = {};
        return d
    }
    return {
        animateChanges: o,
        setActive: a,
        setAnimateFunction: i,
        getState: () => n,
        reset: () => {
            n = Bh(),
            r = !0
        }
    }
}
function kN(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !ey(t, e) : !1
}
function Vn(e=!1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function Bh() {
    return {
        animate: Vn(!0),
        whileInView: Vn(),
        whileHover: Vn(),
        whileTap: Vn(),
        whileDrag: Vn(),
        whileFocus: Vn(),
        exit: Vn()
    }
}
class Ln {
    constructor(t) {
        this.isMounted = !1,
        this.node = t
    }
    update() {}
}
class bN extends Ln {
    constructor(t) {
        super(t),
        t.animationState || (t.animationState = wN(t))
    }
    updateAnimationControlsSubscription() {
        const {animate: t} = this.node.getProps();
        fa(t) && (this.unmountControls = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {animate: t} = this.node.getProps()
          , {animate: n} = this.node.prevProps || {};
        t !== n && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var t;
        this.node.animationState.reset(),
        (t = this.unmountControls) === null || t === void 0 || t.call(this)
    }
}
let SN = 0;
class CN extends Ln {
    constructor() {
        super(...arguments),
        this.id = SN++
    }
    update() {
        if (!this.node.presenceContext)
            return;
        const {isPresent: t, onExitComplete: n} = this.node.presenceContext
          , {isPresent: r} = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === r)
            return;
        const s = this.node.animationState.setActive("exit", !t);
        n && !t && s.then( () => n(this.id))
    }
    mount() {
        const {register: t} = this.node.presenceContext || {};
        t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const NN = {
    animation: {
        Feature: bN
    },
    exit: {
        Feature: CN
    }
};
function ti(e, t, n, r={
    passive: !0
}) {
    return e.addEventListener(t, n, r),
    () => e.removeEventListener(t, n)
}
function mi(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
const EN = e => t => ud(t) && e(t, mi(t));
function Ps(e, t, n, r) {
    return ti(e, t, EN(n), r)
}
const zh = (e, t) => Math.abs(e - t);
function jN(e, t) {
    const n = zh(e.x, t.x)
      , r = zh(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
class Uy {
    constructor(t, n, {transformPagePoint: r, contextWindow: s, dragSnapToOrigin: i=!1}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const d = ll(this.lastMoveEventInfo, this.history)
              , h = this.startEvent !== null
              , y = jN(d.offset, {
                x: 0,
                y: 0
            }) >= 3;
            if (!h && !y)
                return;
            const {point: x} = d
              , {timestamp: g} = _e;
            this.history.push({
                ...x,
                timestamp: g
            });
            const {onStart: k, onMove: p} = this.handlers;
            h || (k && k(this.lastMoveEvent, d),
            this.startEvent = this.lastMoveEvent),
            p && p(this.lastMoveEvent, d)
        }
        ,
        this.handlePointerMove = (d, h) => {
            this.lastMoveEvent = d,
            this.lastMoveEventInfo = al(h, this.transformPagePoint),
            ne.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (d, h) => {
            this.end();
            const {onEnd: y, onSessionEnd: x, resumeAnimation: g} = this.handlers;
            if (this.dragSnapToOrigin && g && g(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const k = ll(d.type === "pointercancel" ? this.lastMoveEventInfo : al(h, this.transformPagePoint), this.history);
            this.startEvent && y && y(d, k),
            x && x(d, k)
        }
        ,
        !ud(t))
            return;
        this.dragSnapToOrigin = i,
        this.handlers = n,
        this.transformPagePoint = r,
        this.contextWindow = s || window;
        const o = mi(t)
          , a = al(o, this.transformPagePoint)
          , {point: l} = a
          , {timestamp: u} = _e;
        this.history = [{
            ...l,
            timestamp: u
        }];
        const {onSessionStart: f} = n;
        f && f(t, ll(a, this.history)),
        this.removeListeners = pi(Ps(this.contextWindow, "pointermove", this.handlePointerMove), Ps(this.contextWindow, "pointerup", this.handlePointerUp), Ps(this.contextWindow, "pointercancel", this.handlePointerUp))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(),
        Pn(this.updatePoint)
    }
}
function al(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}
function Uh(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}
function ll({point: e}, t) {
    return {
        point: e,
        delta: Uh(e, $y(t)),
        offset: Uh(e, TN(t)),
        velocity: PN(t, .1)
    }
}
function TN(e) {
    return e[0]
}
function $y(e) {
    return e[e.length - 1]
}
function PN(e, t) {
    if (e.length < 2)
        return {
            x: 0,
            y: 0
        };
    let n = e.length - 1
      , r = null;
    const s = $y(e);
    for (; n >= 0 && (r = e[n],
    !(s.timestamp - r.timestamp > Jt(t))); )
        n--;
    if (!r)
        return {
            x: 0,
            y: 0
        };
    const i = Zt(s.timestamp - r.timestamp);
    if (i === 0)
        return {
            x: 0,
            y: 0
        };
    const o = {
        x: (s.x - r.x) / i,
        y: (s.y - r.y) / i
    };
    return o.x === 1 / 0 && (o.x = 0),
    o.y === 1 / 0 && (o.y = 0),
    o
}
const Hy = 1e-4
  , _N = 1 - Hy
  , RN = 1 + Hy
  , Wy = .01
  , AN = 0 - Wy
  , DN = 0 + Wy;
function lt(e) {
    return e.max - e.min
}
function MN(e, t, n) {
    return Math.abs(e - t) <= n
}
function $h(e, t, n, r=.5) {
    e.origin = r,
    e.originPoint = ae(t.min, t.max, e.origin),
    e.scale = lt(n) / lt(t),
    e.translate = ae(n.min, n.max, e.origin) - e.originPoint,
    (e.scale >= _N && e.scale <= RN || isNaN(e.scale)) && (e.scale = 1),
    (e.translate >= AN && e.translate <= DN || isNaN(e.translate)) && (e.translate = 0)
}
function _s(e, t, n, r) {
    $h(e.x, t.x, n.x, r ? r.originX : void 0),
    $h(e.y, t.y, n.y, r ? r.originY : void 0)
}
function Hh(e, t, n) {
    e.min = n.min + t.min,
    e.max = e.min + lt(t)
}
function LN(e, t, n) {
    Hh(e.x, t.x, n.x),
    Hh(e.y, t.y, n.y)
}
function Wh(e, t, n) {
    e.min = t.min - n.min,
    e.max = e.min + lt(t)
}
function Rs(e, t, n) {
    Wh(e.x, t.x, n.x),
    Wh(e.y, t.y, n.y)
}
function ON(e, {min: t, max: n}, r) {
    return t !== void 0 && e < t ? e = r ? ae(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? ae(n, e, r.max) : Math.min(e, n)),
    e
}
function Kh(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}
function VN(e, {top: t, left: n, bottom: r, right: s}) {
    return {
        x: Kh(e.x, n, s),
        y: Kh(e.y, t, r)
    }
}
function qh(e, t) {
    let n = t.min - e.min
      , r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n,r] = [r, n]),
    {
        min: n,
        max: r
    }
}
function IN(e, t) {
    return {
        x: qh(e.x, t.x),
        y: qh(e.y, t.y)
    }
}
function FN(e, t) {
    let n = .5;
    const r = lt(e)
      , s = lt(t);
    return s > r ? n = Ur(t.min, t.max - r, e.min) : r > s && (n = Ur(e.min, e.max - s, t.min)),
    sn(0, 1, n)
}
function BN(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
}
const ju = .35;
function zN(e=ju) {
    return e === !1 ? e = 0 : e === !0 && (e = ju),
    {
        x: Yh(e, "left", "right"),
        y: Yh(e, "top", "bottom")
    }
}
function Yh(e, t, n) {
    return {
        min: Gh(e, t),
        max: Gh(e, n)
    }
}
function Gh(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const Xh = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , Nr = () => ({
    x: Xh(),
    y: Xh()
})
  , Qh = () => ({
    min: 0,
    max: 0
})
  , me = () => ({
    x: Qh(),
    y: Qh()
});
function gt(e) {
    return [e("x"), e("y")]
}
function Ky({top: e, left: t, right: n, bottom: r}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}
function UN({x: e, y: t}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}
function $N(e, t) {
    if (!t)
        return e;
    const n = t({
        x: e.left,
        y: e.top
    })
      , r = t({
        x: e.right,
        y: e.bottom
    });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}
function ul(e) {
    return e === void 0 || e === 1
}
function Tu({scale: e, scaleX: t, scaleY: n}) {
    return !ul(e) || !ul(t) || !ul(n)
}
function Bn(e) {
    return Tu(e) || qy(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}
function qy(e) {
    return Jh(e.x) || Jh(e.y)
}
function Jh(e) {
    return e && e !== "0%"
}
function Bo(e, t, n) {
    const r = e - n
      , s = t * r;
    return n + s
}
function Zh(e, t, n, r, s) {
    return s !== void 0 && (e = Bo(e, s, r)),
    Bo(e, n, r) + t
}
function Pu(e, t=0, n=1, r, s) {
    e.min = Zh(e.min, t, n, r, s),
    e.max = Zh(e.max, t, n, r, s)
}
function Yy(e, {x: t, y: n}) {
    Pu(e.x, t.translate, t.scale, t.originPoint),
    Pu(e.y, n.translate, n.scale, n.originPoint)
}
const ep = .999999999999
  , tp = 1.0000000000001;
function HN(e, t, n, r=!1) {
    const s = n.length;
    if (!s)
        return;
    t.x = t.y = 1;
    let i, o;
    for (let a = 0; a < s; a++) {
        i = n[a],
        o = i.projectionDelta;
        const {visualElement: l} = i.options;
        l && l.props.style && l.props.style.display === "contents" || (r && i.options.layoutScroll && i.scroll && i !== i.root && jr(e, {
            x: -i.scroll.offset.x,
            y: -i.scroll.offset.y
        }),
        o && (t.x *= o.x.scale,
        t.y *= o.y.scale,
        Yy(e, o)),
        r && Bn(i.latestValues) && jr(e, i.latestValues))
    }
    t.x < tp && t.x > ep && (t.x = 1),
    t.y < tp && t.y > ep && (t.y = 1)
}
function Er(e, t) {
    e.min = e.min + t,
    e.max = e.max + t
}
function np(e, t, n, r, s=.5) {
    const i = ae(e.min, e.max, s);
    Pu(e, t, n, i, r)
}
function jr(e, t) {
    np(e.x, t.x, t.scaleX, t.scale, t.originX),
    np(e.y, t.y, t.scaleY, t.scale, t.originY)
}
function Gy(e, t) {
    return Ky($N(e.getBoundingClientRect(), t))
}
function WN(e, t, n) {
    const r = Gy(e, n)
      , {scroll: s} = t;
    return s && (Er(r.x, s.offset.x),
    Er(r.y, s.offset.y)),
    r
}
const Xy = ({current: e}) => e ? e.ownerDocument.defaultView : null
  , KN = new WeakMap;
class qN {
    constructor(t) {
        this.openDragLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = me(),
        this.visualElement = t
    }
    start(t, {snapToCursor: n=!1}={}) {
        const {presenceContext: r} = this.visualElement;
        if (r && r.isPresent === !1)
            return;
        const s = f => {
            const {dragSnapToOrigin: d} = this.getProps();
            d ? this.pauseAnimation() : this.stopAnimation(),
            n && this.snapToCursor(mi(f).point)
        }
          , i = (f, d) => {
            const {drag: h, dragPropagation: y, onDragStart: x} = this.getProps();
            if (h && !y && (this.openDragLock && this.openDragLock(),
            this.openDragLock = FS(h),
            !this.openDragLock))
                return;
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            gt(k => {
                let p = this.getAxisMotionValue(k).get() || 0;
                if (Bt.test(p)) {
                    const {projection: m} = this.visualElement;
                    if (m && m.layout) {
                        const v = m.layout.layoutBox[k];
                        v && (p = lt(v) * (parseFloat(p) / 100))
                    }
                }
                this.originPoint[k] = p
            }
            ),
            x && ne.postRender( () => x(f, d)),
            vu(this.visualElement, "transform");
            const {animationState: g} = this.visualElement;
            g && g.setActive("whileDrag", !0)
        }
          , o = (f, d) => {
            const {dragPropagation: h, dragDirectionLock: y, onDirectionLock: x, onDrag: g} = this.getProps();
            if (!h && !this.openDragLock)
                return;
            const {offset: k} = d;
            if (y && this.currentDirection === null) {
                this.currentDirection = YN(k),
                this.currentDirection !== null && x && x(this.currentDirection);
                return
            }
            this.updateAxis("x", d.point, k),
            this.updateAxis("y", d.point, k),
            this.visualElement.render(),
            g && g(f, d)
        }
          , a = (f, d) => this.stop(f, d)
          , l = () => gt(f => {
            var d;
            return this.getAnimationState(f) === "paused" && ((d = this.getAxisMotionValue(f).animation) === null || d === void 0 ? void 0 : d.play())
        }
        )
          , {dragSnapToOrigin: u} = this.getProps();
        this.panSession = new Uy(t,{
            onSessionStart: s,
            onStart: i,
            onMove: o,
            onSessionEnd: a,
            resumeAnimation: l
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: u,
            contextWindow: Xy(this.visualElement)
        })
    }
    stop(t, n) {
        const r = this.isDragging;
        if (this.cancel(),
        !r)
            return;
        const {velocity: s} = n;
        this.startAnimation(s);
        const {onDragEnd: i} = this.getProps();
        i && ne.postRender( () => i(t, n))
    }
    cancel() {
        this.isDragging = !1;
        const {projection: t, animationState: n} = this.visualElement;
        t && (t.isAnimationBlocked = !1),
        this.panSession && this.panSession.end(),
        this.panSession = void 0;
        const {dragPropagation: r} = this.getProps();
        !r && this.openDragLock && (this.openDragLock(),
        this.openDragLock = null),
        n && n.setActive("whileDrag", !1)
    }
    updateAxis(t, n, r) {
        const {drag: s} = this.getProps();
        if (!r || !Ui(t, s, this.currentDirection))
            return;
        const i = this.getAxisMotionValue(t);
        let o = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (o = ON(o, this.constraints[t], this.elastic[t])),
        i.set(o)
    }
    resolveConstraints() {
        var t;
        const {dragConstraints: n, dragElastic: r} = this.getProps()
          , s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (t = this.visualElement.projection) === null || t === void 0 ? void 0 : t.layout
          , i = this.constraints;
        n && Sr(n) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : n && s ? this.constraints = VN(s.layoutBox, n) : this.constraints = !1,
        this.elastic = zN(r),
        i !== this.constraints && s && this.constraints && !this.hasMutatedConstraints && gt(o => {
            this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = BN(s.layoutBox[o], this.constraints[o]))
        }
        )
    }
    resolveRefConstraints() {
        const {dragConstraints: t, onMeasureDragConstraints: n} = this.getProps();
        if (!t || !Sr(t))
            return !1;
        const r = t.current
          , {projection: s} = this.visualElement;
        if (!s || !s.layout)
            return !1;
        const i = WN(r, s.root, this.visualElement.getTransformPagePoint());
        let o = IN(s.layout.layoutBox, i);
        if (n) {
            const a = n(UN(o));
            this.hasMutatedConstraints = !!a,
            a && (o = Ky(a))
        }
        return o
    }
    startAnimation(t) {
        const {drag: n, dragMomentum: r, dragElastic: s, dragTransition: i, dragSnapToOrigin: o, onDragTransitionEnd: a} = this.getProps()
          , l = this.constraints || {}
          , u = gt(f => {
            if (!Ui(f, n, this.currentDirection))
                return;
            let d = l && l[f] || {};
            o && (d = {
                min: 0,
                max: 0
            });
            const h = s ? 200 : 1e6
              , y = s ? 40 : 1e7
              , x = {
                type: "inertia",
                velocity: r ? t[f] : 0,
                bounceStiffness: h,
                bounceDamping: y,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...i,
                ...d
            };
            return this.startAxisValueAnimation(f, x)
        }
        );
        return Promise.all(u).then(a)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return vu(this.visualElement, t),
        r.start(kd(t, r, 0, n, this.visualElement, !1))
    }
    stopAnimation() {
        gt(t => this.getAxisMotionValue(t).stop())
    }
    pauseAnimation() {
        gt(t => {
            var n;
            return (n = this.getAxisMotionValue(t).animation) === null || n === void 0 ? void 0 : n.pause()
        }
        )
    }
    getAnimationState(t) {
        var n;
        return (n = this.getAxisMotionValue(t).animation) === null || n === void 0 ? void 0 : n.state
    }
    getAxisMotionValue(t) {
        const n = `_drag${t.toUpperCase()}`
          , r = this.visualElement.getProps()
          , s = r[n];
        return s || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        gt(n => {
            const {drag: r} = this.getProps();
            if (!Ui(n, r, this.currentDirection))
                return;
            const {projection: s} = this.visualElement
              , i = this.getAxisMotionValue(n);
            if (s && s.layout) {
                const {min: o, max: a} = s.layout.layoutBox[n];
                i.set(t[n] - ae(o, a, .5))
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        const {drag: t, dragConstraints: n} = this.getProps()
          , {projection: r} = this.visualElement;
        if (!Sr(n) || !r || !this.constraints)
            return;
        this.stopAnimation();
        const s = {
            x: 0,
            y: 0
        };
        gt(o => {
            const a = this.getAxisMotionValue(o);
            if (a && this.constraints !== !1) {
                const l = a.get();
                s[o] = FN({
                    min: l,
                    max: l
                }, this.constraints[o])
            }
        }
        );
        const {transformTemplate: i} = this.visualElement.getProps();
        this.visualElement.current.style.transform = i ? i({}, "") : "none",
        r.root && r.root.updateScroll(),
        r.updateLayout(),
        this.resolveConstraints(),
        gt(o => {
            if (!Ui(o, t, null))
                return;
            const a = this.getAxisMotionValue(o)
              , {min: l, max: u} = this.constraints[o];
            a.set(ae(l, u, s[o]))
        }
        )
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        KN.set(this.visualElement, this);
        const t = this.visualElement.current
          , n = Ps(t, "pointerdown", l => {
            const {drag: u, dragListener: f=!0} = this.getProps();
            u && f && this.start(l)
        }
        )
          , r = () => {
            const {dragConstraints: l} = this.getProps();
            Sr(l) && l.current && (this.constraints = this.resolveRefConstraints())
        }
          , {projection: s} = this.visualElement
          , i = s.addEventListener("measure", r);
        s && !s.layout && (s.root && s.root.updateScroll(),
        s.updateLayout()),
        ne.read(r);
        const o = ti(window, "resize", () => this.scalePositionWithinConstraints())
          , a = s.addEventListener("didUpdate", ({delta: l, hasLayoutChanged: u}) => {
            this.isDragging && u && (gt(f => {
                const d = this.getAxisMotionValue(f);
                d && (this.originPoint[f] += l[f].translate,
                d.set(d.get() + l[f].translate))
            }
            ),
            this.visualElement.render())
        }
        );
        return () => {
            o(),
            n(),
            i(),
            a && a()
        }
    }
    getProps() {
        const t = this.visualElement.getProps()
          , {drag: n=!1, dragDirectionLock: r=!1, dragPropagation: s=!1, dragConstraints: i=!1, dragElastic: o=ju, dragMomentum: a=!0} = t;
        return {
            ...t,
            drag: n,
            dragDirectionLock: r,
            dragPropagation: s,
            dragConstraints: i,
            dragElastic: o,
            dragMomentum: a
        }
    }
}
function Ui(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}
function YN(e, t=10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"),
    n
}
class GN extends Ln {
    constructor(t) {
        super(t),
        this.removeGroupControls = ot,
        this.removeListeners = ot,
        this.controls = new qN(t)
    }
    mount() {
        const {dragControls: t} = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || ot
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners()
    }
}
const rp = e => (t, n) => {
    e && ne.postRender( () => e(t, n))
}
;
class XN extends Ln {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = ot
    }
    onPointerDown(t) {
        this.session = new Uy(t,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: Xy(this.node)
        })
    }
    createPanHandlers() {
        const {onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: s} = this.node.getProps();
        return {
            onSessionStart: rp(t),
            onStart: rp(n),
            onMove: r,
            onEnd: (i, o) => {
                delete this.session,
                s && ne.postRender( () => s(i, o))
            }
        }
    }
    mount() {
        this.removePointerDownListener = Ps(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
const oo = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
};
function sp(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const ds = {
    correct: (e, t) => {
        if (!t.target)
            return e;
        if (typeof e == "string")
            if (I.test(e))
                e = parseFloat(e);
            else
                return e;
        const n = sp(e, t.target.x)
          , r = sp(e, t.target.y);
        return `${n}% ${r}%`
    }
}
  , QN = {
    correct: (e, {treeScale: t, projectionDelta: n}) => {
        const r = e
          , s = _n.parse(e);
        if (s.length > 5)
            return r;
        const i = _n.createTransformer(e)
          , o = typeof s[0] != "number" ? 1 : 0
          , a = n.x.scale * t.x
          , l = n.y.scale * t.y;
        s[0 + o] /= a,
        s[1 + o] /= l;
        const u = ae(a, l, .5);
        return typeof s[2 + o] == "number" && (s[2 + o] /= u),
        typeof s[3 + o] == "number" && (s[3 + o] /= u),
        i(s)
    }
};
class JN extends b.Component {
    componentDidMount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: s} = this.props
          , {projection: i} = t;
        xS(ZN),
        i && (n.group && n.group.add(i),
        r && r.register && s && r.register(i),
        i.root.didUpdate(),
        i.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }
        ),
        i.setOptions({
            ...i.options,
            onExitComplete: () => this.safeToRemove()
        })),
        oo.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {layoutDependency: n, visualElement: r, drag: s, isPresent: i} = this.props
          , o = r.projection;
        return o && (o.isPresent = i,
        s || t.layoutDependency !== n || n === void 0 ? o.willUpdate() : this.safeToRemove(),
        t.isPresent !== i && (i ? o.promote() : o.relegate() || ne.postRender( () => {
            const a = o.getStack();
            (!a || !a.members.length) && this.safeToRemove()
        }
        ))),
        null
    }
    componentDidUpdate() {
        const {projection: t} = this.props.visualElement;
        t && (t.root.didUpdate(),
        Xc.postRender( () => {
            !t.currentAnimation && t.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r} = this.props
          , {projection: s} = t;
        s && (s.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(s),
        r && r.deregister && r.deregister(s))
    }
    safeToRemove() {
        const {safeToRemove: t} = this.props;
        t && t()
    }
    render() {
        return null
    }
}
function Qy(e) {
    const [t,n] = Ag()
      , r = b.useContext(Uc);
    return c.jsx(JN, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: b.useContext(zg),
        isPresent: t,
        safeToRemove: n
    })
}
const ZN = {
    borderRadius: {
        ...ds,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: ds,
    borderTopRightRadius: ds,
    borderBottomLeftRadius: ds,
    borderBottomRightRadius: ds,
    boxShadow: QN
};
function eE(e, t, n) {
    const r = Fe(e) ? e : Zs(e);
    return r.start(kd("", r, t, n)),
    r.animation
}
function tE(e) {
    return e instanceof SVGElement && e.tagName !== "svg"
}
const nE = (e, t) => e.depth - t.depth;
class rE {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(t) {
        cd(this.children, t),
        this.isDirty = !0
    }
    remove(t) {
        dd(this.children, t),
        this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(nE),
        this.isDirty = !1,
        this.children.forEach(t)
    }
}
function sE(e, t) {
    const n = zt.now()
      , r = ({timestamp: s}) => {
        const i = s - n;
        i >= t && (Pn(r),
        e(i - t))
    }
    ;
    return ne.read(r, !0),
    () => Pn(r)
}
const Jy = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"]
  , iE = Jy.length
  , ip = e => typeof e == "string" ? parseFloat(e) : e
  , op = e => typeof e == "number" || I.test(e);
function oE(e, t, n, r, s, i) {
    s ? (e.opacity = ae(0, n.opacity !== void 0 ? n.opacity : 1, aE(r)),
    e.opacityExit = ae(t.opacity !== void 0 ? t.opacity : 1, 0, lE(r))) : i && (e.opacity = ae(t.opacity !== void 0 ? t.opacity : 1, n.opacity !== void 0 ? n.opacity : 1, r));
    for (let o = 0; o < iE; o++) {
        const a = `border${Jy[o]}Radius`;
        let l = ap(t, a)
          , u = ap(n, a);
        if (l === void 0 && u === void 0)
            continue;
        l || (l = 0),
        u || (u = 0),
        l === 0 || u === 0 || op(l) === op(u) ? (e[a] = Math.max(ae(ip(l), ip(u), r), 0),
        (Bt.test(u) || Bt.test(l)) && (e[a] += "%")) : e[a] = u
    }
    (t.rotate || n.rotate) && (e.rotate = ae(t.rotate || 0, n.rotate || 0, r))
}
function ap(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const aE = Zy(0, .5, yy)
  , lE = Zy(.5, .95, ot);
function Zy(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(Ur(e, t, r))
}
function lp(e, t) {
    e.min = t.min,
    e.max = t.max
}
function pt(e, t) {
    lp(e.x, t.x),
    lp(e.y, t.y)
}
function up(e, t) {
    e.translate = t.translate,
    e.scale = t.scale,
    e.originPoint = t.originPoint,
    e.origin = t.origin
}
function cp(e, t, n, r, s) {
    return e -= t,
    e = Bo(e, 1 / n, r),
    s !== void 0 && (e = Bo(e, 1 / s, r)),
    e
}
function uE(e, t=0, n=1, r=.5, s, i=e, o=e) {
    if (Bt.test(t) && (t = parseFloat(t),
    t = ae(o.min, o.max, t / 100) - o.min),
    typeof t != "number")
        return;
    let a = ae(i.min, i.max, r);
    e === i && (a -= t),
    e.min = cp(e.min, t, n, a, s),
    e.max = cp(e.max, t, n, a, s)
}
function dp(e, t, [n,r,s], i, o) {
    uE(e, t[n], t[r], t[s], t.scale, i, o)
}
const cE = ["x", "scaleX", "originX"]
  , dE = ["y", "scaleY", "originY"];
function fp(e, t, n, r) {
    dp(e.x, t, cE, n ? n.x : void 0, r ? r.x : void 0),
    dp(e.y, t, dE, n ? n.y : void 0, r ? r.y : void 0)
}
function hp(e) {
    return e.translate === 0 && e.scale === 1
}
function ex(e) {
    return hp(e.x) && hp(e.y)
}
function pp(e, t) {
    return e.min === t.min && e.max === t.max
}
function fE(e, t) {
    return pp(e.x, t.x) && pp(e.y, t.y)
}
function mp(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}
function tx(e, t) {
    return mp(e.x, t.x) && mp(e.y, t.y)
}
function gp(e) {
    return lt(e.x) / lt(e.y)
}
function yp(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}
class hE {
    constructor() {
        this.members = []
    }
    add(t) {
        cd(this.members, t),
        t.scheduleRender()
    }
    remove(t) {
        if (dd(this.members, t),
        t === this.prevLead && (this.prevLead = void 0),
        t === this.lead) {
            const n = this.members[this.members.length - 1];
            n && this.promote(n)
        }
    }
    relegate(t) {
        const n = this.members.findIndex(s => t === s);
        if (n === 0)
            return !1;
        let r;
        for (let s = n; s >= 0; s--) {
            const i = this.members[s];
            if (i.isPresent !== !1) {
                r = i;
                break
            }
        }
        return r ? (this.promote(r),
        !0) : !1
    }
    promote(t, n) {
        const r = this.lead;
        if (t !== r && (this.prevLead = r,
        this.lead = t,
        t.show(),
        r)) {
            r.instance && r.scheduleRender(),
            t.scheduleRender(),
            t.resumeFrom = r,
            n && (t.resumeFrom.preserveOpacity = !0),
            r.snapshot && (t.snapshot = r.snapshot,
            t.snapshot.latestValues = r.animationValues || r.latestValues),
            t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
            const {crossfade: s} = t.options;
            s === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            const {options: n, resumingFrom: r} = t;
            n.onExitComplete && n.onExitComplete(),
            r && r.options.onExitComplete && r.options.onExitComplete()
        }
        )
    }
    scheduleRender() {
        this.members.forEach(t => {
            t.instance && t.scheduleRender(!1)
        }
        )
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}
function pE(e, t, n) {
    let r = "";
    const s = e.x.translate / t.x
      , i = e.y.translate / t.y
      , o = (n == null ? void 0 : n.z) || 0;
    if ((s || i || o) && (r = `translate3d(${s}px, ${i}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n) {
        const {transformPerspective: u, rotate: f, rotateX: d, rotateY: h, skewX: y, skewY: x} = n;
        u && (r = `perspective(${u}px) ${r}`),
        f && (r += `rotate(${f}deg) `),
        d && (r += `rotateX(${d}deg) `),
        h && (r += `rotateY(${h}deg) `),
        y && (r += `skewX(${y}deg) `),
        x && (r += `skewY(${x}deg) `)
    }
    const a = e.x.scale * t.x
      , l = e.y.scale * t.y;
    return (a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`),
    r || "none"
}
const zn = {
    type: "projectionFrame",
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0
}
  , xs = typeof window < "u" && window.MotionDebug !== void 0
  , cl = ["", "X", "Y", "Z"]
  , mE = {
    visibility: "hidden"
}
  , xp = 1e3;
let gE = 0;
function dl(e, t, n, r) {
    const {latestValues: s} = t;
    s[e] && (n[e] = s[e],
    t.setStaticValue(e, 0),
    r && (r[e] = 0))
}
function nx(e) {
    if (e.hasCheckedOptimisedAppear = !0,
    e.root === e)
        return;
    const {visualElement: t} = e.options;
    if (!t)
        return;
    const n = cy(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
        const {layout: s, layoutId: i} = e.options;
        window.MotionCancelOptimisedAnimation(n, "transform", ne, !(s || i))
    }
    const {parent: r} = e;
    r && !r.hasCheckedOptimisedAppear && nx(r)
}
function rx({attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: s}) {
    return class {
        constructor(o={}, a=t == null ? void 0 : t()) {
            this.id = gE++,
            this.animationId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.hasCheckedOptimisedAppear = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.updateScheduled = !1,
            this.scheduleUpdate = () => this.update(),
            this.projectionUpdateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                this.projectionUpdateScheduled = !1,
                xs && (zn.totalNodes = zn.resolvedTargetDeltas = zn.recalculatedProjection = 0),
                this.nodes.forEach(vE),
                this.nodes.forEach(CE),
                this.nodes.forEach(NE),
                this.nodes.forEach(wE),
                xs && window.MotionDebug.record(zn)
            }
            ,
            this.resolvedRelativeTargetAt = 0,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = o,
            this.root = a ? a.root || a : this,
            this.path = a ? [...a.path, a] : [],
            this.parent = a,
            this.depth = a ? a.depth + 1 : 0;
            for (let l = 0; l < this.path.length; l++)
                this.path[l].shouldResetTransform = !0;
            this.root === this && (this.nodes = new rE)
        }
        addEventListener(o, a) {
            return this.eventHandlers.has(o) || this.eventHandlers.set(o, new fd),
            this.eventHandlers.get(o).add(a)
        }
        notifyListeners(o, ...a) {
            const l = this.eventHandlers.get(o);
            l && l.notify(...a)
        }
        hasListeners(o) {
            return this.eventHandlers.has(o)
        }
        mount(o, a=this.root.hasTreeAnimated) {
            if (this.instance)
                return;
            this.isSVG = tE(o),
            this.instance = o;
            const {layoutId: l, layout: u, visualElement: f} = this.options;
            if (f && !f.current && f.mount(o),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            a && (u || l) && (this.isLayoutDirty = !0),
            e) {
                let d;
                const h = () => this.root.updateBlockedByResize = !1;
                e(o, () => {
                    this.root.updateBlockedByResize = !0,
                    d && d(),
                    d = sE(h, 250),
                    oo.hasAnimatedSinceResize && (oo.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(wp))
                }
                )
            }
            l && this.root.registerSharedNode(l, this),
            this.options.animate !== !1 && f && (l || u) && this.addEventListener("didUpdate", ({delta: d, hasLayoutChanged: h, hasRelativeTargetChanged: y, layout: x}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                const g = this.options.transition || f.getDefaultTransition() || _E
                  , {onLayoutAnimationStart: k, onLayoutAnimationComplete: p} = f.getProps()
                  , m = !this.targetLayout || !tx(this.targetLayout, x) || y
                  , v = !h && y;
                if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || v || h && (m || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0),
                    this.setAnimationOrigin(d, v);
                    const w = {
                        ...od(g, "layout"),
                        onPlay: k,
                        onComplete: p
                    };
                    (f.shouldReduceMotion || this.options.layoutRoot) && (w.delay = 0,
                    w.type = !1),
                    this.startAnimation(w)
                } else
                    h || wp(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = x
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            const o = this.getStack();
            o && o.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            Pn(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(EE),
            this.animationId++)
        }
        getTransformTemplate() {
            const {visualElement: o} = this.options;
            return o && o.getProps().transformTemplate
        }
        willUpdate(o=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && nx(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let f = 0; f < this.path.length; f++) {
                const d = this.path[f];
                d.shouldResetTransform = !0,
                d.updateScroll("snapshot"),
                d.options.layoutRoot && d.willUpdate(!1)
            }
            const {layoutId: a, layout: l} = this.options;
            if (a === void 0 && !l)
                return;
            const u = this.getTransformTemplate();
            this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0,
            this.updateSnapshot(),
            o && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(vp);
                return
            }
            this.isUpdating || this.nodes.forEach(bE),
            this.isUpdating = !1,
            this.nodes.forEach(SE),
            this.nodes.forEach(yE),
            this.nodes.forEach(xE),
            this.clearAllSnapshots();
            const a = zt.now();
            _e.delta = sn(0, 1e3 / 60, a - _e.timestamp),
            _e.timestamp = a,
            _e.isProcessing = !0,
            tl.update.process(_e),
            tl.preRender.process(_e),
            tl.render.process(_e),
            _e.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            Xc.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(kE),
            this.sharedNodes.forEach(jE)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            ne.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            ne.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure())
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let l = 0; l < this.path.length; l++)
                    this.path[l].updateScroll();
            const o = this.layout;
            this.layout = this.measure(!1),
            this.layoutCorrected = me(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners("measure", this.layout.layoutBox);
            const {visualElement: a} = this.options;
            a && a.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0)
        }
        updateScroll(o="measure") {
            let a = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === o && (a = !1),
            a) {
                const l = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: o,
                    isRoot: l,
                    offset: n(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : l
                }
            }
        }
        resetTransform() {
            if (!s)
                return;
            const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout
              , a = this.projectionDelta && !ex(this.projectionDelta)
              , l = this.getTransformTemplate()
              , u = l ? l(this.latestValues, "") : void 0
              , f = u !== this.prevTransformTemplateValue;
            o && (a || Bn(this.latestValues) || f) && (s(this.instance, u),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(o=!0) {
            const a = this.measurePageBox();
            let l = this.removeElementScroll(a);
            return o && (l = this.removeTransform(l)),
            RE(l),
            {
                animationId: this.root.animationId,
                measuredBox: a,
                layoutBox: l,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            var o;
            const {visualElement: a} = this.options;
            if (!a)
                return me();
            const l = a.measureViewportBox();
            if (!(((o = this.scroll) === null || o === void 0 ? void 0 : o.wasRoot) || this.path.some(AE))) {
                const {scroll: f} = this.root;
                f && (Er(l.x, f.offset.x),
                Er(l.y, f.offset.y))
            }
            return l
        }
        removeElementScroll(o) {
            var a;
            const l = me();
            if (pt(l, o),
            !((a = this.scroll) === null || a === void 0) && a.wasRoot)
                return l;
            for (let u = 0; u < this.path.length; u++) {
                const f = this.path[u]
                  , {scroll: d, options: h} = f;
                f !== this.root && d && h.layoutScroll && (d.wasRoot && pt(l, o),
                Er(l.x, d.offset.x),
                Er(l.y, d.offset.y))
            }
            return l
        }
        applyTransform(o, a=!1) {
            const l = me();
            pt(l, o);
            for (let u = 0; u < this.path.length; u++) {
                const f = this.path[u];
                !a && f.options.layoutScroll && f.scroll && f !== f.root && jr(l, {
                    x: -f.scroll.offset.x,
                    y: -f.scroll.offset.y
                }),
                Bn(f.latestValues) && jr(l, f.latestValues)
            }
            return Bn(this.latestValues) && jr(l, this.latestValues),
            l
        }
        removeTransform(o) {
            const a = me();
            pt(a, o);
            for (let l = 0; l < this.path.length; l++) {
                const u = this.path[l];
                if (!u.instance || !Bn(u.latestValues))
                    continue;
                Tu(u.latestValues) && u.updateSnapshot();
                const f = me()
                  , d = u.measurePageBox();
                pt(f, d),
                fp(a, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, f)
            }
            return Bn(this.latestValues) && fp(a, this.latestValues),
            a
        }
        setTargetDelta(o) {
            this.targetDelta = o,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(o) {
            this.options = {
                ...this.options,
                ...o,
                crossfade: o.crossfade !== void 0 ? o.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== _e.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(o=!1) {
            var a;
            const l = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = l.isProjectionDirty),
            this.isTransformDirty || (this.isTransformDirty = l.isTransformDirty),
            this.isSharedProjectionDirty || (this.isSharedProjectionDirty = l.isSharedProjectionDirty);
            const u = !!this.resumingFrom || this !== l;
            if (!(o || u && this.isSharedProjectionDirty || this.isProjectionDirty || !((a = this.parent) === null || a === void 0) && a.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
                return;
            const {layout: d, layoutId: h} = this.options;
            if (!(!this.layout || !(d || h))) {
                if (this.resolvedRelativeTargetAt = _e.timestamp,
                !this.targetDelta && !this.relativeTarget) {
                    const y = this.getClosestProjectingParent();
                    y && y.layout && this.animationProgress !== 1 ? (this.relativeParent = y,
                    this.forceRelativeParentToResolveTarget(),
                    this.relativeTarget = me(),
                    this.relativeTargetOrigin = me(),
                    Rs(this.relativeTargetOrigin, this.layout.layoutBox, y.layout.layoutBox),
                    pt(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                }
                if (!(!this.relativeTarget && !this.targetDelta)) {
                    if (this.target || (this.target = me(),
                    this.targetWithTransforms = me()),
                    this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
                    LN(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : pt(this.target, this.layout.layoutBox),
                    Yy(this.target, this.targetDelta)) : pt(this.target, this.layout.layoutBox),
                    this.attemptToResolveRelativeTarget) {
                        this.attemptToResolveRelativeTarget = !1;
                        const y = this.getClosestProjectingParent();
                        y && !!y.resumingFrom == !!this.resumingFrom && !y.options.layoutScroll && y.target && this.animationProgress !== 1 ? (this.relativeParent = y,
                        this.forceRelativeParentToResolveTarget(),
                        this.relativeTarget = me(),
                        this.relativeTargetOrigin = me(),
                        Rs(this.relativeTargetOrigin, this.target, y.target),
                        pt(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                    }
                    xs && zn.resolvedTargetDeltas++
                }
            }
        }
        getClosestProjectingParent() {
            if (!(!this.parent || Tu(this.parent.latestValues) || qy(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        calcProjection() {
            var o;
            const a = this.getLead()
              , l = !!this.resumingFrom || this !== a;
            let u = !0;
            if ((this.isProjectionDirty || !((o = this.parent) === null || o === void 0) && o.isProjectionDirty) && (u = !1),
            l && (this.isSharedProjectionDirty || this.isTransformDirty) && (u = !1),
            this.resolvedRelativeTargetAt === _e.timestamp && (u = !1),
            u)
                return;
            const {layout: f, layoutId: d} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(f || d))
                return;
            pt(this.layoutCorrected, this.layout.layoutBox);
            const h = this.treeScale.x
              , y = this.treeScale.y;
            HN(this.layoutCorrected, this.treeScale, this.path, l),
            a.layout && !a.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (a.target = a.layout.layoutBox,
            a.targetWithTransforms = me());
            const {target: x} = a;
            if (!x) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (up(this.prevProjectionDelta.x, this.projectionDelta.x),
            up(this.prevProjectionDelta.y, this.projectionDelta.y)),
            _s(this.projectionDelta, this.layoutCorrected, x, this.latestValues),
            (this.treeScale.x !== h || this.treeScale.y !== y || !yp(this.projectionDelta.x, this.prevProjectionDelta.x) || !yp(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", x)),
            xs && zn.recalculatedProjection++
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(o=!0) {
            var a;
            if ((a = this.options.visualElement) === null || a === void 0 || a.scheduleRender(),
            o) {
                const l = this.getStack();
                l && l.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = Nr(),
            this.projectionDelta = Nr(),
            this.projectionDeltaWithTransform = Nr()
        }
        setAnimationOrigin(o, a=!1) {
            const l = this.snapshot
              , u = l ? l.latestValues : {}
              , f = {
                ...this.latestValues
            }
              , d = Nr();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !a;
            const h = me()
              , y = l ? l.source : void 0
              , x = this.layout ? this.layout.source : void 0
              , g = y !== x
              , k = this.getStack()
              , p = !k || k.members.length <= 1
              , m = !!(g && !p && this.options.crossfade === !0 && !this.path.some(PE));
            this.animationProgress = 0;
            let v;
            this.mixTargetDelta = w => {
                const S = w / 1e3;
                kp(d.x, o.x, S),
                kp(d.y, o.y, S),
                this.setTargetDelta(d),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Rs(h, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                TE(this.relativeTarget, this.relativeTargetOrigin, h, S),
                v && fE(this.relativeTarget, v) && (this.isProjectionDirty = !1),
                v || (v = me()),
                pt(v, this.relativeTarget)),
                g && (this.animationValues = f,
                oE(f, u, this.latestValues, S, m, p)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = S
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(o) {
            this.notifyListeners("animationStart"),
            this.currentAnimation && this.currentAnimation.stop(),
            this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(),
            this.pendingAnimation && (Pn(this.pendingAnimation),
            this.pendingAnimation = void 0),
            this.pendingAnimation = ne.update( () => {
                oo.hasAnimatedSinceResize = !0,
                this.currentAnimation = eE(0, xp, {
                    ...o,
                    onUpdate: a => {
                        this.mixTargetDelta(a),
                        o.onUpdate && o.onUpdate(a)
                    }
                    ,
                    onComplete: () => {
                        o.onComplete && o.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            const o = this.getStack();
            o && o.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(xp),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            const o = this.getLead();
            let {targetWithTransforms: a, target: l, layout: u, latestValues: f} = o;
            if (!(!a || !l || !u)) {
                if (this !== o && this.layout && u && sx(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
                    l = this.target || me();
                    const d = lt(this.layout.layoutBox.x);
                    l.x.min = o.target.x.min,
                    l.x.max = l.x.min + d;
                    const h = lt(this.layout.layoutBox.y);
                    l.y.min = o.target.y.min,
                    l.y.max = l.y.min + h
                }
                pt(a, l),
                jr(a, f),
                _s(this.projectionDeltaWithTransform, this.layoutCorrected, a, f)
            }
        }
        registerSharedNode(o, a) {
            this.sharedNodes.has(o) || this.sharedNodes.set(o, new hE),
            this.sharedNodes.get(o).add(a);
            const u = a.options.initialPromotionConfig;
            a.promote({
                transition: u ? u.transition : void 0,
                preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0
            })
        }
        isLead() {
            const o = this.getStack();
            return o ? o.lead === this : !0
        }
        getLead() {
            var o;
            const {layoutId: a} = this.options;
            return a ? ((o = this.getStack()) === null || o === void 0 ? void 0 : o.lead) || this : this
        }
        getPrevLead() {
            var o;
            const {layoutId: a} = this.options;
            return a ? (o = this.getStack()) === null || o === void 0 ? void 0 : o.prevLead : void 0
        }
        getStack() {
            const {layoutId: o} = this.options;
            if (o)
                return this.root.sharedNodes.get(o)
        }
        promote({needsReset: o, transition: a, preserveFollowOpacity: l}={}) {
            const u = this.getStack();
            u && u.promote(this, l),
            o && (this.projectionDelta = void 0,
            this.needsReset = !0),
            a && this.setOptions({
                transition: a
            })
        }
        relegate() {
            const o = this.getStack();
            return o ? o.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {visualElement: o} = this.options;
            if (!o)
                return;
            let a = !1;
            const {latestValues: l} = o;
            if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0),
            !a)
                return;
            const u = {};
            l.z && dl("z", o, u, this.animationValues);
            for (let f = 0; f < cl.length; f++)
                dl(`rotate${cl[f]}`, o, u, this.animationValues),
                dl(`skew${cl[f]}`, o, u, this.animationValues);
            o.render();
            for (const f in u)
                o.setStaticValue(f, u[f]),
                this.animationValues && (this.animationValues[f] = u[f]);
            o.scheduleRender()
        }
        getProjectionStyles(o) {
            var a, l;
            if (!this.instance || this.isSVG)
                return;
            if (!this.isVisible)
                return mE;
            const u = {
                visibility: ""
            }
              , f = this.getTransformTemplate();
            if (this.needsReset)
                return this.needsReset = !1,
                u.opacity = "",
                u.pointerEvents = so(o == null ? void 0 : o.pointerEvents) || "",
                u.transform = f ? f(this.latestValues, "") : "none",
                u;
            const d = this.getLead();
            if (!this.projectionDelta || !this.layout || !d.target) {
                const g = {};
                return this.options.layoutId && (g.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1,
                g.pointerEvents = so(o == null ? void 0 : o.pointerEvents) || ""),
                this.hasProjected && !Bn(this.latestValues) && (g.transform = f ? f({}, "") : "none",
                this.hasProjected = !1),
                g
            }
            const h = d.animationValues || d.latestValues;
            this.applyTransformsToTarget(),
            u.transform = pE(this.projectionDeltaWithTransform, this.treeScale, h),
            f && (u.transform = f(h, u.transform));
            const {x: y, y: x} = this.projectionDelta;
            u.transformOrigin = `${y.origin * 100}% ${x.origin * 100}% 0`,
            d.animationValues ? u.opacity = d === this ? (l = (a = h.opacity) !== null && a !== void 0 ? a : this.latestValues.opacity) !== null && l !== void 0 ? l : 1 : this.preserveOpacity ? this.latestValues.opacity : h.opacityExit : u.opacity = d === this ? h.opacity !== void 0 ? h.opacity : "" : h.opacityExit !== void 0 ? h.opacityExit : 0;
            for (const g in Lo) {
                if (h[g] === void 0)
                    continue;
                const {correct: k, applyTo: p} = Lo[g]
                  , m = u.transform === "none" ? h[g] : k(h[g], d);
                if (p) {
                    const v = p.length;
                    for (let w = 0; w < v; w++)
                        u[p[w]] = m
                } else
                    u[g] = m
            }
            return this.options.layoutId && (u.pointerEvents = d === this ? so(o == null ? void 0 : o.pointerEvents) || "" : "none"),
            u
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(o => {
                var a;
                return (a = o.currentAnimation) === null || a === void 0 ? void 0 : a.stop()
            }
            ),
            this.root.nodes.forEach(vp),
            this.root.sharedNodes.clear()
        }
    }
}
function yE(e) {
    e.updateLayout()
}
function xE(e) {
    var t;
    const n = ((t = e.resumeFrom) === null || t === void 0 ? void 0 : t.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
        const {layoutBox: r, measuredBox: s} = e.layout
          , {animationType: i} = e.options
          , o = n.source !== e.layout.source;
        i === "size" ? gt(d => {
            const h = o ? n.measuredBox[d] : n.layoutBox[d]
              , y = lt(h);
            h.min = r[d].min,
            h.max = h.min + y
        }
        ) : sx(i, n.layoutBox, r) && gt(d => {
            const h = o ? n.measuredBox[d] : n.layoutBox[d]
              , y = lt(r[d]);
            h.max = h.min + y,
            e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0,
            e.relativeTarget[d].max = e.relativeTarget[d].min + y)
        }
        );
        const a = Nr();
        _s(a, r, n.layoutBox);
        const l = Nr();
        o ? _s(l, e.applyTransform(s, !0), n.measuredBox) : _s(l, r, n.layoutBox);
        const u = !ex(a);
        let f = !1;
        if (!e.resumeFrom) {
            const d = e.getClosestProjectingParent();
            if (d && !d.resumeFrom) {
                const {snapshot: h, layout: y} = d;
                if (h && y) {
                    const x = me();
                    Rs(x, n.layoutBox, h.layoutBox);
                    const g = me();
                    Rs(g, r, y.layoutBox),
                    tx(x, g) || (f = !0),
                    d.options.layoutRoot && (e.relativeTarget = g,
                    e.relativeTargetOrigin = x,
                    e.relativeParent = d)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: r,
            snapshot: n,
            delta: l,
            layoutDelta: a,
            hasLayoutChanged: u,
            hasRelativeTargetChanged: f
        })
    } else if (e.isLead()) {
        const {onExitComplete: r} = e.options;
        r && r()
    }
    e.options.transition = void 0
}
function vE(e) {
    xs && zn.totalNodes++,
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}
function wE(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}
function kE(e) {
    e.clearSnapshot()
}
function vp(e) {
    e.clearMeasurements()
}
function bE(e) {
    e.isLayoutDirty = !1
}
function SE(e) {
    const {visualElement: t} = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform()
}
function wp(e) {
    e.finishAnimation(),
    e.targetDelta = e.relativeTarget = e.target = void 0,
    e.isProjectionDirty = !0
}
function CE(e) {
    e.resolveTargetDelta()
}
function NE(e) {
    e.calcProjection()
}
function EE(e) {
    e.resetSkewAndRotation()
}
function jE(e) {
    e.removeLeadSnapshot()
}
function kp(e, t, n) {
    e.translate = ae(t.translate, 0, n),
    e.scale = ae(t.scale, 1, n),
    e.origin = t.origin,
    e.originPoint = t.originPoint
}
function bp(e, t, n, r) {
    e.min = ae(t.min, n.min, r),
    e.max = ae(t.max, n.max, r)
}
function TE(e, t, n, r) {
    bp(e.x, t.x, n.x, r),
    bp(e.y, t.y, n.y, r)
}
function PE(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const _E = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , Sp = e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e)
  , Cp = Sp("applewebkit/") && !Sp("chrome/") ? Math.round : ot;
function Np(e) {
    e.min = Cp(e.min),
    e.max = Cp(e.max)
}
function RE(e) {
    Np(e.x),
    Np(e.y)
}
function sx(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !MN(gp(t), gp(n), .2)
}
function AE(e) {
    var t;
    return e !== e.root && ((t = e.scroll) === null || t === void 0 ? void 0 : t.wasRoot)
}
const DE = rx({
    attachResizeListener: (e, t) => ti(e, "resize", t),
    measureScroll: () => ({
        x: document.documentElement.scrollLeft || document.body.scrollLeft,
        y: document.documentElement.scrollTop || document.body.scrollTop
    }),
    checkIsScrollRoot: () => !0
})
  , fl = {
    current: void 0
}
  , ix = rx({
    measureScroll: e => ({
        x: e.scrollLeft,
        y: e.scrollTop
    }),
    defaultParent: () => {
        if (!fl.current) {
            const e = new DE({});
            e.mount(window),
            e.setOptions({
                layoutScroll: !0
            }),
            fl.current = e
        }
        return fl.current
    }
    ,
    resetTransform: (e, t) => {
        e.style.transform = t !== void 0 ? t : "none"
    }
    ,
    checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
})
  , ME = {
    pan: {
        Feature: XN
    },
    drag: {
        Feature: GN,
        ProjectionNode: ix,
        MeasureLayout: Qy
    }
};
function Ep(e, t, n) {
    const {props: r} = e;
    e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
    const s = "onHover" + n
      , i = r[s];
    i && ne.postRender( () => i(t, mi(t)))
}
class LE extends Ln {
    mount() {
        const {current: t} = this.node;
        t && (this.unmount = MS(t, n => (Ep(this.node, n, "Start"),
        r => Ep(this.node, r, "End"))))
    }
    unmount() {}
}
class OE extends Ln {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }
        !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = pi(ti(this.node.current, "focus", () => this.onFocus()), ti(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
function jp(e, t, n) {
    const {props: r} = e;
    e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
    const s = "onTap" + (n === "End" ? "" : n)
      , i = r[s];
    i && ne.postRender( () => i(t, mi(t)))
}
class VE extends Ln {
    mount() {
        const {current: t} = this.node;
        t && (this.unmount = IS(t, n => (jp(this.node, n, "Start"),
        (r, {success: s}) => jp(this.node, r, s ? "End" : "Cancel")), {
            useGlobalTarget: this.node.props.globalTapTarget
        }))
    }
    unmount() {}
}
const _u = new WeakMap
  , hl = new WeakMap
  , IE = e => {
    const t = _u.get(e.target);
    t && t(e)
}
  , FE = e => {
    e.forEach(IE)
}
;
function BE({root: e, ...t}) {
    const n = e || document;
    hl.has(n) || hl.set(n, {});
    const r = hl.get(n)
      , s = JSON.stringify(t);
    return r[s] || (r[s] = new IntersectionObserver(FE,{
        root: e,
        ...t
    })),
    r[s]
}
function zE(e, t, n) {
    const r = BE(t);
    return _u.set(e, n),
    r.observe(e),
    () => {
        _u.delete(e),
        r.unobserve(e)
    }
}
const UE = {
    some: 0,
    all: 1
};
class $E extends Ln {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {viewport: t={}} = this.node.getProps()
          , {root: n, margin: r, amount: s="some", once: i} = t
          , o = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof s == "number" ? s : UE[s]
        }
          , a = l => {
            const {isIntersecting: u} = l;
            if (this.isInView === u || (this.isInView = u,
            i && !u && this.hasEnteredView))
                return;
            u && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive("whileInView", u);
            const {onViewportEnter: f, onViewportLeave: d} = this.node.getProps()
              , h = u ? f : d;
            h && h(l)
        }
        ;
        return zE(this.node.current, o, a)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u")
            return;
        const {props: t, prevProps: n} = this.node;
        ["amount", "margin", "root"].some(HE(t, n)) && this.startObserver()
    }
    unmount() {}
}
function HE({viewport: e={}}, {viewport: t={}}={}) {
    return n => e[n] !== t[n]
}
const WE = {
    inView: {
        Feature: $E
    },
    tap: {
        Feature: VE
    },
    focus: {
        Feature: OE
    },
    hover: {
        Feature: LE
    }
}
  , KE = {
    layout: {
        ProjectionNode: ix,
        MeasureLayout: Qy
    }
}
  , Ru = {
    current: null
}
  , ox = {
    current: !1
};
function qE() {
    if (ox.current = !0,
    !!Wc)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)")
              , t = () => Ru.current = e.matches;
            e.addListener(t),
            t()
        } else
            Ru.current = !1
}
const YE = [...Ry, Oe, _n]
  , GE = e => YE.find(_y(e))
  , Tp = new WeakMap;
function XE(e, t, n) {
    for (const r in t) {
        const s = t[r]
          , i = n[r];
        if (Fe(s))
            e.addValue(r, s);
        else if (Fe(i))
            e.addValue(r, Zs(s, {
                owner: e
            }));
        else if (i !== s)
            if (e.hasValue(r)) {
                const o = e.getValue(r);
                o.liveStyle === !0 ? o.jump(s) : o.hasAnimated || o.set(s)
            } else {
                const o = e.getStaticValue(r);
                e.addValue(r, Zs(o !== void 0 ? o : s, {
                    owner: e
                }))
            }
    }
    for (const r in n)
        t[r] === void 0 && e.removeValue(r);
    return t
}
const Pp = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
class QE {
    scrapeMotionValuesFromProps(t, n, r) {
        return {}
    }
    constructor({parent: t, props: n, presenceContext: r, reducedMotionConfig: s, blockInitialAnimation: i, visualState: o}, a={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.values = new Map,
        this.KeyframeResolver = xd,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify("Update", this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.renderScheduledAt = 0,
        this.scheduleRender = () => {
            const y = zt.now();
            this.renderScheduledAt < y && (this.renderScheduledAt = y,
            ne.render(this.render, !1, !0))
        }
        ;
        const {latestValues: l, renderState: u, onUpdate: f} = o;
        this.onUpdate = f,
        this.latestValues = l,
        this.baseTarget = {
            ...l
        },
        this.initialValues = n.initial ? {
            ...l
        } : {},
        this.renderState = u,
        this.parent = t,
        this.props = n,
        this.presenceContext = r,
        this.depth = t ? t.depth + 1 : 0,
        this.reducedMotionConfig = s,
        this.options = a,
        this.blockInitialAnimation = !!i,
        this.isControllingVariants = ha(n),
        this.isVariantNode = Fg(n),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(t && t.current);
        const {willChange: d, ...h} = this.scrapeMotionValuesFromProps(n, {}, this);
        for (const y in h) {
            const x = h[y];
            l[y] !== void 0 && Fe(x) && x.set(l[y], !1)
        }
    }
    mount(t) {
        this.current = t,
        Tp.set(t, this),
        this.projection && !this.projection.instance && this.projection.mount(t),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (n, r) => this.bindToMotionValue(r, n)),
        ox.current || qE(),
        this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : Ru.current,
        this.parent && this.parent.children.add(this),
        this.update(this.props, this.presenceContext)
    }
    unmount() {
        Tp.delete(this.current),
        this.projection && this.projection.unmount(),
        Pn(this.notifyUpdate),
        Pn(this.render),
        this.valueSubscriptions.forEach(t => t()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent && this.parent.children.delete(this);
        for (const t in this.events)
            this.events[t].clear();
        for (const t in this.features) {
            const n = this.features[t];
            n && (n.unmount(),
            n.isMounted = !1)
        }
        this.current = null
    }
    bindToMotionValue(t, n) {
        this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
        const r = ir.has(t)
          , s = n.on("change", a => {
            this.latestValues[t] = a,
            this.props.onUpdate && ne.preRender(this.notifyUpdate),
            r && this.projection && (this.projection.isTransformDirty = !0)
        }
        )
          , i = n.on("renderRequest", this.scheduleRender);
        let o;
        window.MotionCheckAppearSync && (o = window.MotionCheckAppearSync(this, t, n)),
        this.valueSubscriptions.set(t, () => {
            s(),
            i(),
            o && o(),
            n.owner && n.stop()
        }
        )
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    updateFeatures() {
        let t = "animation";
        for (t in $r) {
            const n = $r[t];
            if (!n)
                continue;
            const {isEnabled: r, Feature: s} = n;
            if (!this.features[t] && s && r(this.props) && (this.features[t] = new s(this)),
            this.features[t]) {
                const i = this.features[t];
                i.isMounted ? i.update() : (i.mount(),
                i.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : me()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = t,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = n;
        for (let r = 0; r < Pp.length; r++) {
            const s = Pp[r];
            this.propEventSubscriptions[s] && (this.propEventSubscriptions[s](),
            delete this.propEventSubscriptions[s]);
            const i = "on" + s
              , o = t[i];
            o && (this.propEventSubscriptions[s] = this.on(s, o))
        }
        this.prevMotionValues = XE(this, this.scrapeMotionValuesFromProps(t, this.prevProps, this), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue(),
        this.onUpdate && this.onUpdate(this)
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n)
            return n.variantChildren && n.variantChildren.add(t),
            () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        const r = this.values.get(t);
        n !== r && (r && this.removeValue(t),
        this.bindToMotionValue(t, n),
        this.values.set(t, n),
        this.latestValues[t] = n.get())
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(),
        this.valueSubscriptions.delete(t)),
        delete this.latestValues[t],
        this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t])
            return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = Zs(n === null ? void 0 : n, {
            owner: this
        }),
        this.addValue(t, r)),
        r
    }
    readValue(t, n) {
        var r;
        let s = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : (r = this.getBaseTargetFromProps(this.props, t)) !== null && r !== void 0 ? r : this.readValueFromInstance(this.current, t, this.options);
        return s != null && (typeof s == "string" && (Ty(s) || vy(s)) ? s = parseFloat(s) : !GE(s) && _n.test(n) && (s = Ny(t, n)),
        this.setBaseTarget(t, Fe(s) ? s.get() : s)),
        Fe(s) ? s.get() : s
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var n;
        const {initial: r} = this.props;
        let s;
        if (typeof r == "string" || typeof r == "object") {
            const o = Jc(this.props, r, (n = this.presenceContext) === null || n === void 0 ? void 0 : n.custom);
            o && (s = o[t])
        }
        if (r && s !== void 0)
            return s;
        const i = this.getBaseTargetFromProps(this.props, t);
        return i !== void 0 && !Fe(i) ? i : this.initialValues[t] !== void 0 && s === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new fd),
        this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
}
class ax extends QE {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = Ay
    }
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        return t.style ? t.style[n] : void 0
    }
    removeValueFromRenderState(t, {vars: n, style: r}) {
        delete n[t],
        delete r[t]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        const {children: t} = this.props;
        Fe(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }
        ))
    }
}
function JE(e) {
    return window.getComputedStyle(e)
}
class ZE extends ax {
    constructor() {
        super(...arguments),
        this.type = "html",
        this.renderInstance = Yg
    }
    readValueFromInstance(t, n) {
        if (ir.has(n)) {
            const r = yd(n);
            return r && r.default || 0
        } else {
            const r = JE(t)
              , s = (Wg(n) ? r.getPropertyValue(n) : r[n]) || 0;
            return typeof s == "string" ? s.trim() : s
        }
    }
    measureInstanceViewportBox(t, {transformPagePoint: n}) {
        return Gy(t, n)
    }
    build(t, n, r) {
        td(t, n, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return id(t, n, r)
    }
}
class ej extends ax {
    constructor() {
        super(...arguments),
        this.type = "svg",
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = me
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (ir.has(n)) {
            const r = yd(n);
            return r && r.default || 0
        }
        return n = Gg.has(n) ? n : Gc(n),
        t.getAttribute(n)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return Jg(t, n, r)
    }
    build(t, n, r) {
        nd(t, n, this.isSVGTag, r.transformTemplate)
    }
    renderInstance(t, n, r, s) {
        Xg(t, n, r, s)
    }
    mount(t) {
        this.isSVGTag = sd(t.tagName),
        super.mount(t)
    }
}
const tj = (e, t) => Qc(e) ? new ej(t) : new ZE(t,{
    allowProjection: e !== b.Fragment
})
  , nj = jS({
    ...NN,
    ...WE,
    ...ME,
    ...KE
}, tj)
  , xe = U2(nj);
function rj() {
    return c.jsx("div", {
        className: "flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900",
        children: c.jsx(xe.div, {
            className: "w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full",
            animate: {
                rotate: 360
            },
            transition: {
                duration: 1,
                repeat: 1 / 0,
                ease: "linear"
            }
        })
    })
}
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sj = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , ij = e => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (t, n, r) => r ? r.toUpperCase() : n.toLowerCase())
  , _p = e => {
    const t = ij(e);
    return t.charAt(0).toUpperCase() + t.slice(1)
}
  , lx = (...e) => e.filter( (t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim()
  , oj = e => {
    for (const t in e)
        if (t.startsWith("aria-") || t === "role" || t === "title")
            return !0
}
;
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var aj = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lj = b.forwardRef( ({color: e="currentColor", size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: s="", children: i, iconNode: o, ...a}, l) => b.createElement("svg", {
    ref: l,
    ...aj,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: lx("lucide", s),
    ...!i && !oj(a) && {
        "aria-hidden": "true"
    },
    ...a
}, [...o.map( ([u,f]) => b.createElement(u, f)), ...Array.isArray(i) ? i : [i]]));
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U = (e, t) => {
    const n = b.forwardRef( ({className: r, ...s}, i) => b.createElement(lj, {
        ref: i,
        iconNode: t,
        className: lx(`lucide-${sj(_p(e))}`, `lucide-${e}`, r),
        ...s
    }));
    return n.displayName = _p(e),
    n
}
;
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uj = [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}], ["path", {
    d: "m12 5 7 7-7 7",
    key: "xquz4c"
}]]
  , ux = U("arrow-right", uj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cj = [["path", {
    d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
    key: "1yiouv"
}], ["circle", {
    cx: "12",
    cy: "8",
    r: "6",
    key: "1vp47v"
}]]
  , bd = U("award", cj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dj = [["path", {
    d: "M8 2v4",
    key: "1cmpym"
}], ["path", {
    d: "M16 2v4",
    key: "4m81vk"
}], ["rect", {
    width: "18",
    height: "18",
    x: "3",
    y: "4",
    rx: "2",
    key: "1hopcy"
}], ["path", {
    d: "M3 10h18",
    key: "8toen8"
}]]
  , fj = U("calendar", dj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hj = [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["line", {
    x1: "12",
    x2: "12",
    y1: "8",
    y2: "12",
    key: "1pkeuh"
}], ["line", {
    x1: "12",
    x2: "12.01",
    y1: "16",
    y2: "16",
    key: "4dfq90"
}]]
  , pj = U("circle-alert", hj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mj = [["path", {
    d: "m16 18 6-6-6-6",
    key: "eg8j8"
}], ["path", {
    d: "m8 6-6 6 6 6",
    key: "ppft3o"
}]]
  , Sd = U("code", mj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gj = [["path", {
    d: "M12 15V3",
    key: "m9g1x1"
}], ["path", {
    d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
    key: "ih7n3h"
}], ["path", {
    d: "m7 10 5 5 5-5",
    key: "brsn70"
}]]
  , yj = U("download", gj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xj = [["path", {
    d: "M15 3h6v6",
    key: "1q9fwt"
}], ["path", {
    d: "M10 14 21 3",
    key: "gplh6r"
}], ["path", {
    d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
    key: "a6xqqp"
}]]
  , Cd = U("external-link", xj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vj = [["path", {
    d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
    key: "1jg4f8"
}]]
  , wj = U("facebook", vj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kj = [["path", {
    d: "M12 22h6a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3.072",
    key: "n6s66f"
}], ["path", {
    d: "M14 2v4a2 2 0 0 0 2 2h4",
    key: "tnqrlb"
}], ["path", {
    d: "m6.69 16.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.88.001l-1.846.85a.5.5 0 0 1-.693-.593l1.29-4.88",
    key: "1e6yvx"
}], ["circle", {
    cx: "5",
    cy: "14",
    r: "3",
    key: "ufru5t"
}]]
  , bj = U("file-badge", kj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sj = [["path", {
    d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
    key: "1rqfz7"
}], ["path", {
    d: "M14 2v4a2 2 0 0 0 2 2h4",
    key: "tnqrlb"
}], ["path", {
    d: "M10 9H8",
    key: "b1mrlr"
}], ["path", {
    d: "M16 13H8",
    key: "t4e002"
}], ["path", {
    d: "M16 17H8",
    key: "z1uh3a"
}]]
  , Cj = U("file-text", Sj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nj = [["path", {
    d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
    key: "1kt360"
}]]
  , cx = U("folder", Nj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ej = [["path", {
    d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
    key: "tonef"
}], ["path", {
    d: "M9 18c-4.51 2-5-2-7-2",
    key: "9comsn"
}]]
  , dx = U("github", Ej);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jj = [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["path", {
    d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
    key: "13o1zl"
}], ["path", {
    d: "M2 12h20",
    key: "9i4pu4"
}]]
  , Rp = U("globe", jj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tj = [["rect", {
    width: "20",
    height: "20",
    x: "2",
    y: "2",
    rx: "5",
    ry: "5",
    key: "2e1cvw"
}], ["path", {
    d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
    key: "9exkf1"
}], ["line", {
    x1: "17.5",
    x2: "17.51",
    y1: "6.5",
    y2: "6.5",
    key: "r4j83e"
}]]
  , Pj = U("instagram", Tj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _j = [["path", {
    d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",
    key: "g0fldk"
}], ["path", {
    d: "m21 2-9.6 9.6",
    key: "1j0ho8"
}], ["circle", {
    cx: "7.5",
    cy: "15.5",
    r: "5.5",
    key: "yqb3hr"
}]]
  , fx = U("key", _j);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rj = [["rect", {
    width: "7",
    height: "9",
    x: "3",
    y: "3",
    rx: "1",
    key: "10lvy0"
}], ["rect", {
    width: "7",
    height: "5",
    x: "14",
    y: "3",
    rx: "1",
    key: "16une8"
}], ["rect", {
    width: "7",
    height: "9",
    x: "14",
    y: "12",
    rx: "1",
    key: "1hutg5"
}], ["rect", {
    width: "7",
    height: "5",
    x: "3",
    y: "16",
    rx: "1",
    key: "ldoo1y"
}]]
  , Aj = U("layout-dashboard", Rj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dj = [["path", {
    d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
    key: "c2jq9f"
}], ["rect", {
    width: "4",
    height: "12",
    x: "2",
    y: "9",
    key: "mk3on5"
}], ["circle", {
    cx: "4",
    cy: "4",
    r: "2",
    key: "bt5ra8"
}]]
  , Mj = U("linkedin", Dj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lj = [["rect", {
    width: "18",
    height: "11",
    x: "3",
    y: "11",
    rx: "2",
    ry: "2",
    key: "1w4ew1"
}], ["path", {
    d: "M7 11V7a5 5 0 0 1 10 0v4",
    key: "fwvmzm"
}]]
  , Ap = U("lock", Lj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Oj = [["path", {
    d: "m16 17 5-5-5-5",
    key: "1bji2h"
}], ["path", {
    d: "M21 12H9",
    key: "dn1m92"
}], ["path", {
    d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
    key: "1uf3rs"
}]]
  , Vj = U("log-out", Oj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ij = [["path", {
    d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
    key: "132q7q"
}], ["rect", {
    x: "2",
    y: "4",
    width: "20",
    height: "16",
    rx: "2",
    key: "izxlao"
}]]
  , Fj = U("mail", Ij);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bj = [["path", {
    d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
    key: "1r0f0z"
}], ["circle", {
    cx: "12",
    cy: "10",
    r: "3",
    key: "ilqhr7"
}]]
  , zj = U("map-pin", Bj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uj = [["path", {
    d: "M4 12h16",
    key: "1lakjw"
}], ["path", {
    d: "M4 18h16",
    key: "19g7jn"
}], ["path", {
    d: "M4 6h16",
    key: "1o0s65"
}]]
  , hx = U("menu", Uj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $j = [["path", {
    d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
    key: "a7tn18"
}]]
  , Au = U("moon", $j);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hj = [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}], ["path", {
    d: "M12 5v14",
    key: "s699le"
}]]
  , ga = U("plus", Hj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wj = [["path", {
    d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
    key: "m3kijz"
}], ["path", {
    d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
    key: "1fmvmk"
}], ["path", {
    d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",
    key: "1f8sc4"
}], ["path", {
    d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",
    key: "qeys4"
}]]
  , Kj = U("rocket", Wj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qj = [["path", {
    d: "m21 21-4.34-4.34",
    key: "14j7rj"
}], ["circle", {
    cx: "11",
    cy: "11",
    r: "8",
    key: "4ej97u"
}]]
  , Yj = U("search", qj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gj = [["path", {
    d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
    key: "1ffxy3"
}], ["path", {
    d: "m21.854 2.147-10.94 10.939",
    key: "12cjpa"
}]]
  , Xj = U("send", Gj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qj = [["path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    key: "oel41y"
}], ["path", {
    d: "m9 12 2 2 4-4",
    key: "dzmm74"
}]]
  , Jj = U("shield-check", Qj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zj = [["path", {
    d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",
    key: "1m0v6g"
}], ["path", {
    d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
    key: "ohrbg2"
}]]
  , ya = U("square-pen", Zj);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eT = [["circle", {
    cx: "12",
    cy: "12",
    r: "4",
    key: "4exip2"
}], ["path", {
    d: "M12 2v2",
    key: "tus03m"
}], ["path", {
    d: "M12 20v2",
    key: "1lh1kg"
}], ["path", {
    d: "m4.93 4.93 1.41 1.41",
    key: "149t6j"
}], ["path", {
    d: "m17.66 17.66 1.41 1.41",
    key: "ptbguv"
}], ["path", {
    d: "M2 12h2",
    key: "1t8f8n"
}], ["path", {
    d: "M20 12h2",
    key: "1q8mjw"
}], ["path", {
    d: "m6.34 17.66-1.41 1.41",
    key: "1m8zz5"
}], ["path", {
    d: "m19.07 4.93-1.41 1.41",
    key: "1shlcs"
}]]
  , Du = U("sun", eT);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tT = [["path", {
    d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
    key: "vktsd0"
}], ["circle", {
    cx: "7.5",
    cy: "7.5",
    r: ".5",
    fill: "currentColor",
    key: "kqv944"
}]]
  , px = U("tag", tT);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nT = [["path", {
    d: "M3 6h18",
    key: "d0wm0j"
}], ["path", {
    d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",
    key: "4alrt4"
}], ["path", {
    d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",
    key: "v07s0e"
}]]
  , xa = U("trash", nT);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rT = [["path", {
    d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
    key: "wmoenq"
}], ["path", {
    d: "M12 9v4",
    key: "juzpu7"
}], ["path", {
    d: "M12 17h.01",
    key: "p32p05"
}]]
  , sT = U("triangle-alert", rT);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const iT = [["path", {
    d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
    key: "pff0z6"
}]]
  , oT = U("twitter", iT);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const aT = [["path", {
    d: "M12 3v12",
    key: "1x0j5s"
}], ["path", {
    d: "m17 8-5-5-5 5",
    key: "7q97r8"
}], ["path", {
    d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
    key: "ih7n3h"
}]]
  , lT = U("upload", aT);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uT = [["path", {
    d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
    key: "975kel"
}], ["circle", {
    cx: "12",
    cy: "7",
    r: "4",
    key: "17ys0d"
}]]
  , cT = U("user", uT);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dT = [["path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    key: "1yyitq"
}], ["path", {
    d: "M16 3.128a4 4 0 0 1 0 7.744",
    key: "16gr8j"
}], ["path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87",
    key: "kshegd"
}], ["circle", {
    cx: "9",
    cy: "7",
    r: "4",
    key: "nufk8"
}]]
  , fT = U("users", dT);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hT = [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]]
  , gi = U("x", hT);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pT = [["path", {
    d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
    key: "1q2vi4"
}], ["path", {
    d: "m10 15 5-3-5-3z",
    key: "1jp15x"
}]]
  , mx = U("youtube", pT);
function mT({message: e, onRetry: t}) {
    return c.jsx("div", {
        className: "flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 px-4",
        children: c.jsxs("div", {
            className: "text-center max-w-md",
            children: [c.jsx(pj, {
                className: "w-16 h-16 text-red-500 mx-auto mb-4"
            }), c.jsx("h2", {
                className: "text-2xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                children: "Something went wrong"
            }), c.jsx("p", {
                className: "text-gray-600 dark:text-gray-400 mb-6",
                children: e
            }), t && c.jsx("button", {
                onClick: t,
                className: "px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors",
                children: "Try Again"
            })]
        })
    })
}
function gT() {
    const [e,t] = b.useState(!1)
      , [n,r] = b.useState(!1)
      , {theme: s, toggleTheme: i} = Dc()
      , {content: o} = Ke();
    b.useEffect( () => {
        const u = () => {
            r(window.scrollY > 20)
        }
        ;
        return window.addEventListener("scroll", u),
        () => window.removeEventListener("scroll", u)
    }
    , []);
    const a = [{
        href: "#home",
        label: "Home"
    }, {
        href: "#about",
        label: "About"
    }, {
        href: "#skills",
        label: "Skills"
    }, {
        href: "#certifications",
        label: "Certifications"
    }, {
        href: "#projects",
        label: "Projects"
    }, {
        href: "#contact",
        label: "Contact"
    }]
      , l = (u, f) => {
        u.preventDefault();
        const d = document.querySelector(f);
        d && (d.scrollIntoView({
            behavior: "smooth"
        }),
        t(!1))
    }
    ;
    return c.jsxs("nav", {
        className: `fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${n ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-lg" : "bg-transparent"}`,
        children: [c.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: c.jsxs("div", {
                className: "flex items-center justify-between h-16",
                children: [c.jsx("a", {
                    href: "#home",
                    onClick: u => l(u, "#home"),
                    className: "text-2xl font-heading font-bold text-gray-900 dark:text-white",
                    children: (o == null ? void 0 : o.heroName) || "Portfolio"
                }), c.jsxs("div", {
                    className: "hidden md:flex items-center gap-8",
                    children: [a.map(u => c.jsx("a", {
                        href: u.href,
                        onClick: f => l(f, u.href),
                        className: "text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors",
                        children: u.label
                    }, u.href)), c.jsx(uu, {
                        to: "/admin/login",
                        className: "px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors",
                        children: "Admin"
                    }), c.jsx("button", {
                        onClick: i,
                        className: "p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors",
                        "aria-label": "Toggle theme",
                        children: s === "light" ? c.jsx(Au, {
                            className: "w-5 h-5 text-gray-700 dark:text-gray-300"
                        }) : c.jsx(Du, {
                            className: "w-5 h-5 text-gray-700 dark:text-gray-300"
                        })
                    })]
                }), c.jsxs("div", {
                    className: "md:hidden flex items-center gap-2",
                    children: [c.jsx("button", {
                        onClick: i,
                        className: "p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors",
                        "aria-label": "Toggle theme",
                        children: s === "light" ? c.jsx(Au, {
                            className: "w-5 h-5 text-gray-700 dark:text-gray-300"
                        }) : c.jsx(Du, {
                            className: "w-5 h-5 text-gray-700 dark:text-gray-300"
                        })
                    }), c.jsx("button", {
                        onClick: () => t(!e),
                        className: "p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors",
                        "aria-label": "Toggle menu",
                        children: e ? c.jsx(gi, {
                            className: "w-6 h-6 text-gray-700 dark:text-gray-300"
                        }) : c.jsx(hx, {
                            className: "w-6 h-6 text-gray-700 dark:text-gray-300"
                        })
                    })]
                })]
            })
        }), e && c.jsx(xe.div, {
            initial: {
                opacity: 0,
                y: -20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            className: "md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800",
            children: c.jsxs("div", {
                className: "px-4 py-4 space-y-3",
                children: [a.map(u => c.jsx("a", {
                    href: u.href,
                    onClick: f => l(f, u.href),
                    className: "block py-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors",
                    children: u.label
                }, u.href)), c.jsx(uu, {
                    to: "/admin/login",
                    className: "block py-2 text-primary-600 dark:text-primary-400 font-medium",
                    children: "Admin Login"
                })]
            })
        })]
    })
}
function yT() {
    const {content: e} = Ke()
      , t = n => {
        const r = document.querySelector(n);
        r && r.scrollIntoView({
            behavior: "smooth"
        })
    }
    ;
    return e ? c.jsx("section", {
        id: "home",
        className: "min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 px-4 pt-16",
        children: c.jsx("div", {
            className: "max-w-4xl mx-auto text-center",
            children: c.jsxs(xe.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .6
                },
                children: [c.jsx("h1", {
                    className: "text-5xl md:text-7xl font-heading font-bold text-gray-900 dark:text-white mb-4",
                    children: e.heroName
                }), c.jsx("p", {
                    className: "text-2xl md:text-3xl text-primary-600 dark:text-primary-400 font-medium mb-6",
                    children: e.heroTitle
                }), c.jsx("p", {
                    className: "text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto",
                    children: e.heroTagline
                }), c.jsxs("div", {
                    className: "flex flex-col sm:flex-row gap-4 justify-center",
                    children: [c.jsxs("button", {
                        onClick: () => t("#projects"),
                        className: "inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium transition-colors",
                        children: ["View My Work", c.jsx(ux, {
                            className: "w-5 h-5"
                        })]
                    }), c.jsxs("button", {
                        onClick: () => t("#contact"),
                        className: "inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-primary-600 dark:hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 rounded-xl font-medium transition-colors",
                        children: ["Get In Touch", c.jsx(yj, {
                            className: "w-5 h-5"
                        })]
                    })]
                })]
            })
        })
    }) : null
}
function xT() {
    const {content: e} = Ke()
      , t = [{
        icon: Sd,
        title: "Clean Code",
        description: "Writing maintainable, scalable, and efficient code"
    }, {
        icon: Kj,
        title: "Fast Performance",
        description: "Optimized solutions for the best user experience"
    }, {
        icon: fT,
        title: "User-Focused",
        description: "Designing with the end user in mind"
    }];
    return e ? c.jsx("section", {
        id: "about",
        className: "py-20 bg-white dark:bg-gray-900 px-4",
        children: c.jsxs("div", {
            className: "max-w-6xl mx-auto",
            children: [c.jsxs(xe.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .6
                },
                className: "text-center mb-16",
                children: [c.jsx("h2", {
                    className: "text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4",
                    children: "About Me"
                }), c.jsx("p", {
                    className: "text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto",
                    children: e.aboutText
                })]
            }), c.jsx("div", {
                className: "grid md:grid-cols-3 gap-8",
                children: t.map( (n, r) => c.jsxs(xe.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .6,
                        delay: r * .1
                    },
                    className: "p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-400 transition-colors",
                    children: [c.jsx("div", {
                        className: "w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mb-4",
                        children: c.jsx(n.icon, {
                            className: "w-6 h-6 text-primary-600 dark:text-primary-400"
                        })
                    }), c.jsx("h3", {
                        className: "text-xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                        children: n.title
                    }), c.jsx("p", {
                        className: "text-gray-600 dark:text-gray-400",
                        children: n.description
                    })]
                }, n.title))
            })]
        })
    }) : null
}
function vT() {
    const {skills: e, categories: t} = Ke()
      , n = t.reduce( (r, s) => (r[s.name] = e.filter(i => i.category === s.id),
    r), {});
    return c.jsx("section", {
        id: "skills",
        className: "py-20 bg-gray-50 dark:bg-gray-800 px-4",
        children: c.jsxs("div", {
            className: "max-w-6xl mx-auto",
            children: [c.jsxs(xe.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .6
                },
                className: "text-center mb-16",
                children: [c.jsx("h2", {
                    className: "text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4",
                    children: "Skills & Expertise"
                }), c.jsx("p", {
                    className: "text-lg text-gray-600 dark:text-gray-400",
                    children: "Technologies and tools I work with"
                })]
            }), c.jsx("div", {
                className: "space-y-12",
                children: Object.entries(n).map( ([r,s], i) => c.jsxs(xe.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .6,
                        delay: i * .1
                    },
                    children: [c.jsx("h3", {
                        className: "text-2xl font-heading font-bold text-gray-900 dark:text-white mb-6",
                        children: r
                    }), c.jsx("div", {
                        className: "space-y-4",
                        children: s.map(o => c.jsxs("div", {
                            children: [c.jsxs("div", {
                                className: "flex justify-between mb-2",
                                children: [c.jsx("span", {
                                    className: "text-gray-700 dark:text-gray-300 font-medium",
                                    children: o.name
                                }), c.jsxs("span", {
                                    className: "text-gray-600 dark:text-gray-400",
                                    children: [o.proficiency, "%"]
                                })]
                            }), c.jsx("div", {
                                className: "w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden",
                                children: c.jsx(xe.div, {
                                    initial: {
                                        width: 0
                                    },
                                    whileInView: {
                                        width: `${o.proficiency}%`
                                    },
                                    viewport: {
                                        once: !0
                                    },
                                    transition: {
                                        duration: 1,
                                        delay: .2
                                    },
                                    className: "h-full bg-primary-600 dark:bg-primary-500 rounded-full"
                                })
                            })]
                        }, o.id))
                    })]
                }, r))
            })]
        })
    })
}
const wT = e => {
    if (Array.isArray(e))
        return e.filter(t => typeof t == "string");
    if (typeof e == "string")
        try {
            const t = JSON.parse(e);
            if (Array.isArray(t))
                return t.filter(n => typeof n == "string")
        } catch {
            return e.split(",").map(t => t.trim()).filter(Boolean)
        }
    return []
}
  , kT = e => e.title || e.name || "Certification"
  , bT = e => e.issuer || e.issuing_organization || e.organization || "Issuing organization"
  , ST = e => e.date || e.issue_date || e.issued_at || e.created_at || ""
  , CT = e => e.certificate || e.certificate_file || e.certificate_url || e.image || ""
  , NT = e => e.website_link || e.website_url || e.credential_url || e.link || ""
  , ET = e => !e || /^(https?:)?\/\//i.test(e) || e.startsWith("data:") || e.startsWith("blob:") ? e : e.startsWith("/") ? `${(ie.defaults.baseURL || "").replace(/\/api\/?$/i, "")}${e}` : e
  , jT = e => !e || /^(https?:)?\/\//i.test(e) || e.startsWith("mailto:") ? e : `https://${e}`;
function TT() {
    const {certifications: e} = Ke();
    return e.length === 0 ? null : c.jsx("section", {
        id: "certifications",
        className: "py-20 bg-white dark:bg-gray-900 px-4",
        children: c.jsxs("div", {
            className: "max-w-6xl mx-auto",
            children: [c.jsxs(xe.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .6
                },
                className: "text-center mb-16",
                children: [c.jsx("h2", {
                    className: "text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4",
                    children: "Certifications"
                }), c.jsx("p", {
                    className: "text-lg text-gray-600 dark:text-gray-400",
                    children: "Credentials and training that support my technical work"
                })]
            }), c.jsx("div", {
                className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8",
                children: e.map( (t, n) => {
                    const r = kT(t)
                      , s = bT(t)
                      , i = ST(t)
                      , o = ET(CT(t))
                      , a = jT(NT(t))
                      , l = wT(t.skills);
                    return c.jsxs(xe.article, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        transition: {
                            duration: .6,
                            delay: n * .1
                        },
                        className: "p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-400 transition-colors",
                        children: [c.jsx("a", {
                            href: o,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "block aspect-video overflow-hidden bg-gray-200 dark:bg-gray-700 rounded-lg mb-5",
                            children: c.jsx("img", {
                                src: t.image,
                                alt: `${r} certificate`,
                                className: "w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            })
                        }), c.jsxs("div", {
                            className: "flex items-start justify-between gap-4 mb-5",
                            children: [c.jsx("div", {
                                className: "w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center",
                                children: c.jsx(bd, {
                                    className: "w-6 h-6 text-primary-600 dark:text-primary-400"
                                })
                            }), i && c.jsxs("div", {
                                className: "inline-flex items-center gap-2 px-3 py-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-600 dark:text-gray-400",
                                children: [c.jsx(fj, {
                                    className: "w-4 h-4"
                                }), i]
                            })]
                        }), c.jsx("h3", {
                            className: "text-xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                            children: r
                        }), c.jsxs("div", {
                            className: "flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium mb-3",
                            children: [c.jsx(Jj, {
                                className: "w-4 h-4"
                            }), s]
                        }), t.description && c.jsx("p", {
                            className: "text-gray-600 dark:text-gray-400 mb-5",
                            children: t.description
                        }), l.length > 0 && c.jsx("div", {
                            className: "flex flex-wrap gap-2 mb-5",
                            children: l.map(u => c.jsx("span", {
                                className: "px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm",
                                children: u
                            }, u))
                        }), c.jsxs("div", {
                            className: "flex flex-wrap gap-3",
                            children: [o && c.jsxs("a", {
                                href: o,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium",
                                children: ["Certificate", c.jsx(bj, {
                                    className: "w-4 h-4"
                                })]
                            }), a && c.jsxs("a", {
                                href: a,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "inline-flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium",
                                children: ["Website", c.jsx(Cd, {
                                    className: "w-4 h-4"
                                })]
                            })]
                        })]
                    }, t.id)
                }
                )
            })]
        })
    })
}
function PT() {
    const {projects: e, categories: t} = Ke()
      , [n,r] = b.useState(null)
      , s = n ? e.filter(i => i.category === n) : e;
    return c.jsx("section", {
        id: "projects",
        className: "py-20 bg-white dark:bg-gray-900 px-4",
        children: c.jsxs("div", {
            className: "max-w-6xl mx-auto",
            children: [c.jsxs(xe.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .6
                },
                className: "text-center mb-12",
                children: [c.jsx("h2", {
                    className: "text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4",
                    children: "Featured Projects"
                }), c.jsx("p", {
                    className: "text-lg text-gray-600 dark:text-gray-400 mb-8",
                    children: "A selection of my recent work"
                }), c.jsxs("div", {
                    className: "flex flex-wrap justify-center gap-3",
                    children: [c.jsx("button", {
                        onClick: () => r(null),
                        className: `px-4 py-2 rounded-lg font-medium transition-colors ${n === null ? "bg-primary-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"}`,
                        children: "All"
                    }), t.map(i => c.jsx("button", {
                        onClick: () => r(i.id),
                        className: `px-4 py-2 rounded-lg font-medium transition-colors ${n === i.id ? "bg-primary-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"}`,
                        children: i.name
                    }, i.id))]
                })]
            }), c.jsx("div", {
                className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8",
                children: s.map( (i, o) => c.jsxs(xe.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .6,
                        delay: o * .1
                    },
                    className: "bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-400 transition-colors group",
                    children: [c.jsx("div", {
                        className: "aspect-video overflow-hidden bg-gray-200 dark:bg-gray-700",
                        children: c.jsx("img", {
                            src: i.image,
                            alt: i.title,
                            className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        })
                    }), c.jsxs("div", {
                        className: "p-6",
                        children: [c.jsx("h3", {
                            className: "text-xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                            children: i.title
                        }), c.jsx("p", {
                            className: "text-gray-600 dark:text-gray-400 mb-4 line-clamp-2",
                            children: i.description
                        }), c.jsx("div", {
                            className: "flex flex-wrap gap-2 mb-4",
                            children: i.tech_stack.map(a => c.jsx("span", {
                                className: "px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm",
                                children: a
                            }, a))
                        }), c.jsxs("div", {
                            className: "flex gap-3",
                            children: [i.github_link && c.jsx("a", {
                                href: i.github_link,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors",
                                "aria-label": "View on GitHub",
                                children: c.jsx(dx, {
                                    className: "w-5 h-5 text-gray-700 dark:text-gray-300"
                                })
                            }), i.demo_link && c.jsx("a", {
                                href: i.demo_link,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors",
                                "aria-label": "View demo",
                                children: c.jsx(Cd, {
                                    className: "w-5 h-5 text-gray-700 dark:text-gray-300"
                                })
                            }), i.youtube_link && c.jsx("a", {
                                href: i.youtube_link,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors",
                                "aria-label": "Watch on YouTube",
                                children: c.jsx(mx, {
                                    className: "w-5 h-5 text-gray-700 dark:text-gray-300"
                                })
                            })]
                        })]
                    })]
                }, i.id))
            })]
        })
    })
}
function _T() {
    const {content: e} = Ke()
      , [t,n] = b.useState({
        name: "",
        email: "",
        message: ""
    })
      , r = i => {
        i.preventDefault(),
        X.info("Contact form submission requires backend integration"),
        n({
            name: "",
            email: "",
            message: ""
        })
    }
    ;
    if (!e)
        return null;
    const s = [{
        icon: dx,
        url: e.socialLinks.github,
        label: "GitHub"
    }, {
        icon: Mj,
        url: e.socialLinks.linkedin,
        label: "LinkedIn"
    }, {
        icon: oT,
        url: e.socialLinks.twitter,
        label: "Twitter"
    }, {
        icon: mx,
        url: e.socialLinks.youtube,
        label: "YouTube"
    }, {
        icon: Pj,
        url: e.socialLinks.instagram,
        label: "Instagram"
    }, {
        icon: wj,
        url: e.socialLinks.facebook,
        label: "Facebook"
    }, {
        icon: Xj,
        url: e.socialLinks.telegram,
        label: "Telegram"
    }, {
        icon: Rp,
        url: e.socialLinks.discord,
        label: "Discord"
    }, {
        icon: Rp,
        url: e.socialLinks.website,
        label: "Website"
    }].filter(i => i.url);
    return c.jsx("section", {
        id: "contact",
        className: "py-20 bg-gray-50 dark:bg-gray-800 px-4",
        children: c.jsxs("div", {
            className: "max-w-6xl mx-auto",
            children: [c.jsxs(xe.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .6
                },
                className: "text-center mb-16",
                children: [c.jsx("h2", {
                    className: "text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4",
                    children: "Get In Touch"
                }), c.jsx("p", {
                    className: "text-lg text-gray-600 dark:text-gray-400",
                    children: "Let's discuss your next project"
                })]
            }), c.jsxs("div", {
                className: "grid md:grid-cols-2 gap-12",
                children: [c.jsxs(xe.div, {
                    initial: {
                        opacity: 0,
                        x: -20
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .6
                    },
                    children: [c.jsx("h3", {
                        className: "text-2xl font-heading font-bold text-gray-900 dark:text-white mb-6",
                        children: "Contact Information"
                    }), c.jsxs("div", {
                        className: "space-y-4 mb-8",
                        children: [c.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [c.jsx("div", {
                                className: "w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center",
                                children: c.jsx(Fj, {
                                    className: "w-5 h-5 text-primary-600 dark:text-primary-400"
                                })
                            }), c.jsx("a", {
                                href: `mailto:${e.contactEmail}`,
                                className: "text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors",
                                children: e.contactEmail
                            })]
                        }), e.location && c.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [c.jsx("div", {
                                className: "w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center",
                                children: c.jsx(zj, {
                                    className: "w-5 h-5 text-primary-600 dark:text-primary-400"
                                })
                            }), c.jsx("span", {
                                className: "text-gray-700 dark:text-gray-300",
                                children: e.location
                            })]
                        })]
                    }), s.length > 0 && c.jsxs(c.Fragment, {
                        children: [c.jsx("h4", {
                            className: "text-xl font-heading font-bold text-gray-900 dark:text-white mb-4",
                            children: "Connect With Me"
                        }), c.jsx("div", {
                            className: "flex flex-wrap gap-3",
                            children: s.map(i => c.jsx("a", {
                                href: i.url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-400 rounded-lg transition-colors",
                                "aria-label": i.label,
                                children: c.jsx(i.icon, {
                                    className: "w-5 h-5 text-gray-700 dark:text-gray-300"
                                })
                            }, i.label))
                        })]
                    })]
                }), c.jsxs(xe.form, {
                    initial: {
                        opacity: 0,
                        x: 20
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .6
                    },
                    onSubmit: r,
                    className: "space-y-6",
                    children: [c.jsxs("div", {
                        children: [c.jsx("label", {
                            htmlFor: "name",
                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                            children: "Name"
                        }), c.jsx("input", {
                            type: "text",
                            id: "name",
                            value: t.name,
                            onChange: i => n({
                                ...t,
                                name: i.target.value
                            }),
                            required: !0,
                            className: "w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-colors text-gray-900 dark:text-white"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            htmlFor: "email",
                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                            children: "Email"
                        }), c.jsx("input", {
                            type: "email",
                            id: "email",
                            value: t.email,
                            onChange: i => n({
                                ...t,
                                email: i.target.value
                            }),
                            required: !0,
                            className: "w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-colors text-gray-900 dark:text-white"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            htmlFor: "message",
                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                            children: "Message"
                        }), c.jsx("textarea", {
                            id: "message",
                            value: t.message,
                            onChange: i => n({
                                ...t,
                                message: i.target.value
                            }),
                            required: !0,
                            rows: 5,
                            className: "w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-colors text-gray-900 dark:text-white resize-none"
                        })]
                    }), c.jsx("button", {
                        type: "submit",
                        className: "w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors",
                        children: "Send Message"
                    })]
                })]
            })]
        })
    })
}
function RT() {
    const {content: e} = Ke()
      , t = n => {
        const r = document.querySelector(n);
        r && r.scrollIntoView({
            behavior: "smooth"
        })
    }
    ;
    return c.jsx("footer", {
        className: "bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12 px-4",
        children: c.jsxs("div", {
            className: "max-w-6xl mx-auto",
            children: [c.jsxs("div", {
                className: "grid md:grid-cols-2 gap-8 mb-8",
                children: [c.jsxs("div", {
                    children: [c.jsx("h3", {
                        className: "text-2xl font-heading font-bold text-gray-900 dark:text-white mb-4",
                        children: (e == null ? void 0 : e.heroName) || "Portfolio"
                    }), c.jsx("p", {
                        className: "text-gray-600 dark:text-gray-400",
                        children: (e == null ? void 0 : e.heroTitle) || "Developer & Designer"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("h4", {
                        className: "text-lg font-heading font-bold text-gray-900 dark:text-white mb-4",
                        children: "Quick Links"
                    }), c.jsx("div", {
                        className: "flex flex-wrap gap-4",
                        children: ["#home", "#about", "#skills", "#projects", "#contact"].map(n => c.jsx("button", {
                            onClick: () => t(n),
                            className: "text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors",
                            children: n.slice(1).charAt(0).toUpperCase() + n.slice(2)
                        }, n))
                    })]
                })]
            }), c.jsx("div", {
                className: "pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-600 dark:text-gray-400",
                children: c.jsxs("p", {
                    children: ["© ", new Date().getFullYear(), " ", (e == null ? void 0 : e.heroName) || "Portfolio", ". All rights reserved."]
                })
            })]
        })
    })
}
function AT() {
    return c.jsxs("div", {
        className: "w-full min-h-screen bg-white dark:bg-gray-900",
        children: [c.jsx(gT, {}), c.jsx(yT, {}), c.jsx(xT, {}), c.jsx(vT, {}), c.jsx(TT, {}), c.jsx(PT, {}), c.jsx(_T, {}), c.jsx(RT, {})]
    })
}
function DT() {
    const [e,t] = b.useState({
        username: "",
        password: ""
    })
      , [n,r] = b.useState(!1)
      , {login: s} = Bc()
      , {theme: i} = Dc()
      , o = async a => {
        a.preventDefault(),
        r(!0);
        try {
            await s(e)
        } catch {
            r(!1)
        }
    }
    ;
    return c.jsx("div", {
        className: "min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 px-4",
        children: c.jsx(xe.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                duration: .6
            },
            className: "w-full max-w-md",
            children: c.jsxs("div", {
                className: "bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700",
                children: [c.jsxs("div", {
                    className: "text-center mb-8",
                    children: [c.jsx("div", {
                        className: "w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4",
                        children: c.jsx(Ap, {
                            className: "w-8 h-8 text-primary-600 dark:text-primary-400"
                        })
                    }), c.jsx("h1", {
                        className: "text-3xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                        children: "Admin Login"
                    }), c.jsx("p", {
                        className: "text-gray-600 dark:text-gray-400",
                        children: "Sign in to manage your portfolio"
                    })]
                }), c.jsxs("form", {
                    onSubmit: o,
                    className: "space-y-6",
                    children: [c.jsxs("div", {
                        children: [c.jsx("label", {
                            htmlFor: "username",
                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                            children: "Username"
                        }), c.jsxs("div", {
                            className: "relative",
                            children: [c.jsx(cT, {
                                className: "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                            }), c.jsx("input", {
                                type: "text",
                                id: "username",
                                value: e.username,
                                onChange: a => t({
                                    ...e,
                                    username: a.target.value
                                }),
                                required: !0,
                                className: "w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-colors text-gray-900 dark:text-white",
                                placeholder: "Enter your username"
                            })]
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            htmlFor: "password",
                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                            children: "Password"
                        }), c.jsxs("div", {
                            className: "relative",
                            children: [c.jsx(Ap, {
                                className: "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                            }), c.jsx("input", {
                                type: "password",
                                id: "password",
                                value: e.password,
                                onChange: a => t({
                                    ...e,
                                    password: a.target.value
                                }),
                                required: !0,
                                className: "w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-colors text-gray-900 dark:text-white",
                                placeholder: "Enter your password"
                            })]
                        })]
                    }), c.jsx("button", {
                        type: "submit",
                        disabled: n,
                        className: "w-full py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors",
                        children: n ? "Signing in..." : "Sign In"
                    })]
                })]
            })
        })
    })
}
function MT() {
    const [e,t] = b.useState(!1)
      , {logout: n, user: r} = Bc()
      , {theme: s, toggleTheme: i} = Dc()
      , o = Xr()
      , a = Qr()
      , l = [{
        path: "/admin",
        icon: Aj,
        label: "Dashboard"
    }, {
        path: "/admin/projects",
        icon: cx,
        label: "Projects"
    }, {
        path: "/admin/categories",
        icon: px,
        label: "Categories"
    }, {
        path: "/admin/skills",
        icon: Sd,
        label: "Skills"
    }, {
        path: "/admin/certifications",
        icon: bd,
        label: "Certifications"
    }, {
        path: "/admin/content",
        icon: Cj,
        label: "Content"
    }, {
        path: "/admin/change-password",
        icon: fx,
        label: "Change Password"
    }]
      , u = () => {
        n()
    }
    ;
    return c.jsxs("div", {
        className: "min-h-screen bg-gray-50 dark:bg-gray-900",
        children: [c.jsxs("div", {
            className: "lg:hidden fixed top-0 left-0 right-0 z-20 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between",
            children: [c.jsx("h1", {
                className: "text-xl font-heading font-bold text-gray-900 dark:text-white",
                children: "Admin Panel"
            }), c.jsx("button", {
                onClick: () => t(!e),
                className: "p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors",
                "aria-label": "Toggle menu",
                children: e ? c.jsx(gi, {
                    className: "w-6 h-6 text-gray-700 dark:text-gray-300"
                }) : c.jsx(hx, {
                    className: "w-6 h-6 text-gray-700 dark:text-gray-300"
                })
            })]
        }), c.jsxs("aside", {
            className: `fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-30 transition-transform duration-300 ${e ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`,
            children: [c.jsxs("div", {
                className: "p-6 border-b border-gray-200 dark:border-gray-700",
                children: [c.jsx("h1", {
                    className: "text-2xl font-heading font-bold text-gray-900 dark:text-white",
                    children: "Admin Panel"
                }), c.jsxs("p", {
                    className: "text-sm text-gray-600 dark:text-gray-400 mt-1",
                    children: ["Welcome, ", r == null ? void 0 : r.username]
                })]
            }), c.jsx("nav", {
                className: "p-4 space-y-2",
                children: l.map(f => {
                    const d = o.pathname === f.path;
                    return c.jsxs(uu, {
                        to: f.path,
                        onClick: () => t(!1),
                        className: `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${d ? "bg-primary-600 text-white" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}`,
                        children: [c.jsx(f.icon, {
                            className: "w-5 h-5"
                        }), c.jsx("span", {
                            className: "font-medium",
                            children: f.label
                        })]
                    }, f.path)
                }
                )
            }), c.jsxs("div", {
                className: "absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700 space-y-2",
                children: [c.jsxs("button", {
                    onClick: () => {
                        a("/"),
                        t(!1)
                    }
                    ,
                    className: "w-full flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors",
                    children: [c.jsx(Cd, {
                        className: "w-5 h-5"
                    }), c.jsx("span", {
                        className: "font-medium",
                        children: "View Site"
                    })]
                }), c.jsxs("button", {
                    onClick: i,
                    className: "w-full flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors",
                    children: [s === "light" ? c.jsx(Au, {
                        className: "w-5 h-5"
                    }) : c.jsx(Du, {
                        className: "w-5 h-5"
                    }), c.jsx("span", {
                        className: "font-medium",
                        children: "Toggle Theme"
                    })]
                }), c.jsxs("button", {
                    onClick: u,
                    className: "w-full flex items-center gap-3 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors",
                    children: [c.jsx(Vj, {
                        className: "w-5 h-5"
                    }), c.jsx("span", {
                        className: "font-medium",
                        children: "Logout"
                    })]
                })]
            })]
        }), e && c.jsx("div", {
            onClick: () => t(!1),
            className: "fixed inset-0 bg-black/50 z-20 lg:hidden"
        }), c.jsx("main", {
            className: "lg:ml-64 pt-16 lg:pt-0 min-h-screen",
            children: c.jsx("div", {
                className: "p-6",
                children: c.jsx(Y1, {})
            })
        })]
    })
}
function LT() {
    const {projects: e, categories: t, skills: n, certifications: r} = Ke()
      , s = Qr()
      , i = [{
        label: "Total Projects",
        value: e.length,
        icon: cx,
        color: "bg-blue-500",
        path: "/admin/projects"
    }, {
        label: "Categories",
        value: t.length,
        icon: px,
        color: "bg-green-500",
        path: "/admin/categories"
    }, {
        label: "Skills",
        value: n.length,
        icon: Sd,
        color: "bg-purple-500",
        path: "/admin/skills"
    }, {
        label: "Certifications",
        value: r.length,
        icon: bd,
        color: "bg-amber-500",
        path: "/admin/certifications"
    }]
      , o = e.slice(0, 5)
      , a = r.slice(0, 5);
    return c.jsxs("div", {
        children: [c.jsxs("div", {
            className: "mb-8",
            children: [c.jsx("h1", {
                className: "text-3xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                children: "Dashboard"
            }), c.jsx("p", {
                className: "text-gray-600 dark:text-gray-400",
                children: "Overview of your portfolio content"
            })]
        }), c.jsx("div", {
            className: "grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8",
            children: i.map( (l, u) => c.jsxs(xe.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .3,
                    delay: u * .1
                },
                onClick: () => s(l.path),
                className: "bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-400 transition-colors cursor-pointer",
                children: [c.jsxs("div", {
                    className: "flex items-center justify-between mb-4",
                    children: [c.jsx("div", {
                        className: `w-12 h-12 ${l.color} rounded-lg flex items-center justify-center`,
                        children: c.jsx(l.icon, {
                            className: "w-6 h-6 text-white"
                        })
                    }), c.jsx(ux, {
                        className: "w-5 h-5 text-gray-400"
                    })]
                }), c.jsx("p", {
                    className: "text-3xl font-heading font-bold text-gray-900 dark:text-white mb-1",
                    children: l.value
                }), c.jsx("p", {
                    className: "text-gray-600 dark:text-gray-400",
                    children: l.label
                })]
            }, l.label))
        }), c.jsxs("div", {
            className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden",
            children: [c.jsx("div", {
                className: "px-6 py-4 border-b border-gray-200 dark:border-gray-700",
                children: c.jsx("h2", {
                    className: "text-xl font-heading font-bold text-gray-900 dark:text-white",
                    children: "Recent Projects"
                })
            }), c.jsx("div", {
                className: "overflow-x-auto",
                children: c.jsxs("table", {
                    className: "w-full",
                    children: [c.jsx("thead", {
                        className: "bg-gray-50 dark:bg-gray-900",
                        children: c.jsxs("tr", {
                            children: [c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Title"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Category"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Tech Stack"
                            })]
                        })
                    }), c.jsx("tbody", {
                        className: "divide-y divide-gray-200 dark:divide-gray-700",
                        children: o.map(l => c.jsxs("tr", {
                            className: "hover:bg-gray-50 dark:hover:bg-gray-700",
                            children: [c.jsx("td", {
                                className: "px-6 py-4 text-sm text-gray-900 dark:text-white font-medium",
                                children: l.title
                            }), c.jsx("td", {
                                className: "px-6 py-4 text-sm text-gray-600 dark:text-gray-400",
                                children: l.categoryName
                            }), c.jsx("td", {
                                className: "px-6 py-4",
                                children: c.jsxs("div", {
                                    className: "flex flex-wrap gap-1",
                                    children: [l.tech_stack.slice(0, 3).map(u => c.jsx("span", {
                                        className: "px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded text-xs",
                                        children: u
                                    }, u)), l.tech_stack.length > 3 && c.jsxs("span", {
                                        className: "px-2 py-1 text-gray-500 dark:text-gray-400 text-xs",
                                        children: ["+", l.tech_stack.length - 3]
                                    })]
                                })
                            })]
                        }, l.id))
                    })]
                })
            })]
        }), c.jsxs("div", {
            className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden mt-8",
            children: [c.jsx("div", {
                className: "px-6 py-4 border-b border-gray-200 dark:border-gray-700",
                children: c.jsx("h2", {
                    className: "text-xl font-heading font-bold text-gray-900 dark:text-white",
                    children: "Recent Certifications"
                })
            }), c.jsx("div", {
                className: "overflow-x-auto",
                children: c.jsxs("table", {
                    className: "w-full",
                    children: [c.jsx("thead", {
                        className: "bg-gray-50 dark:bg-gray-900",
                        children: c.jsxs("tr", {
                            children: [c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Certificate"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Issuer"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Date"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Links"
                            })]
                        })
                    }), c.jsxs("tbody", {
                        className: "divide-y divide-gray-200 dark:divide-gray-700",
                        children: [a.map(l => {
                            const u = l.title || l.name || "Certification"
                              , f = l.issuer || l.issuing_organization || l.organization || "Issuing organization"
                              , d = l.date || l.issue_date || l.issued_at || l.created_at || ""
                              , h = l.certificate || l.certificate_file || l.certificate_url || l.image
                              , y = l.website_link || l.website_url || l.credential_url || l.link;
                            return c.jsxs("tr", {
                                className: "hover:bg-gray-50 dark:hover:bg-gray-700",
                                children: [c.jsx("td", {
                                    className: "px-6 py-4 text-sm text-gray-900 dark:text-white font-medium",
                                    children: u
                                }), c.jsx("td", {
                                    className: "px-6 py-4 text-sm text-gray-600 dark:text-gray-400",
                                    children: f
                                }), c.jsx("td", {
                                    className: "px-6 py-4 text-sm text-gray-600 dark:text-gray-400",
                                    children: d || "-"
                                }), c.jsx("td", {
                                    className: "px-6 py-4",
                                    children: c.jsxs("div", {
                                        className: "flex flex-wrap gap-2",
                                        children: [h && c.jsx("span", {
                                            className: "px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded text-xs",
                                            children: "Certificate"
                                        }), y && c.jsx("span", {
                                            className: "px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs",
                                            children: "Website"
                                        }), !h && !y && c.jsx("span", {
                                            className: "text-sm text-gray-500 dark:text-gray-400",
                                            children: "-"
                                        })]
                                    })
                                })]
                            }, l.id)
                        }
                        ), a.length === 0 && c.jsx("tr", {
                            children: c.jsx("td", {
                                colSpan: 4,
                                className: "px-6 py-6 text-center text-sm text-gray-500 dark:text-gray-400",
                                children: "No certifications found"
                            })
                        })]
                    })]
                })
            })]
        })]
    })
}
function va({isOpen: e, onClose: t, title: n, children: r}) {
    return b.useEffect( () => {
        const s = i => {
            i.key === "Escape" && t()
        }
        ;
        return e && (document.addEventListener("keydown", s),
        document.body.style.overflow = "hidden"),
        () => {
            document.removeEventListener("keydown", s),
            document.body.style.overflow = "unset"
        }
    }
    , [e, t]),
    c.jsx(Mg, {
        children: e && c.jsxs(c.Fragment, {
            children: [c.jsx(xe.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                exit: {
                    opacity: 0
                },
                onClick: t,
                className: "fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            }), c.jsx("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center p-4",
                children: c.jsxs(xe.div, {
                    initial: {
                        opacity: 0,
                        scale: .95
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    exit: {
                        opacity: 0,
                        scale: .95
                    },
                    className: "bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto",
                    children: [c.jsxs("div", {
                        className: "sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between",
                        children: [c.jsx("h2", {
                            className: "text-xl font-heading font-bold text-gray-900 dark:text-white",
                            children: n
                        }), c.jsx("button", {
                            onClick: t,
                            className: "p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors",
                            "aria-label": "Close modal",
                            children: c.jsx(gi, {
                                className: "w-5 h-5 text-gray-500 dark:text-gray-400"
                            })
                        })]
                    }), c.jsx("div", {
                        className: "p-6",
                        children: r
                    })]
                })
            })]
        })
    })
}
function wa({isOpen: e, onClose: t, onConfirm: n, title: r, message: s}) {
    return c.jsx(Mg, {
        children: e && c.jsxs(c.Fragment, {
            children: [c.jsx(xe.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                exit: {
                    opacity: 0
                },
                onClick: t,
                className: "fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            }), c.jsx("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center p-4",
                children: c.jsx(xe.div, {
                    initial: {
                        opacity: 0,
                        scale: .95
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    exit: {
                        opacity: 0,
                        scale: .95
                    },
                    className: "bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6",
                    children: c.jsxs("div", {
                        className: "flex items-start gap-4",
                        children: [c.jsx("div", {
                            className: "flex-shrink-0 w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center",
                            children: c.jsx(sT, {
                                className: "w-6 h-6 text-red-600 dark:text-red-400"
                            })
                        }), c.jsxs("div", {
                            className: "flex-1",
                            children: [c.jsx("h3", {
                                className: "text-lg font-heading font-bold text-gray-900 dark:text-white mb-2",
                                children: r
                            }), c.jsx("p", {
                                className: "text-gray-600 dark:text-gray-400 mb-6",
                                children: s
                            }), c.jsxs("div", {
                                className: "flex gap-3 justify-end",
                                children: [c.jsx("button", {
                                    onClick: t,
                                    className: "px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
                                    children: "Cancel"
                                }), c.jsx("button", {
                                    onClick: () => {
                                        n(),
                                        t()
                                    }
                                    ,
                                    className: "px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors",
                                    children: "Delete"
                                })]
                            })]
                        })]
                    })
                })
            })]
        })
    })
}
function gx({tags: e, onChange: t, placeholder: n="Add tag..."}) {
    const [r,s] = b.useState("")
      , i = a => {
        a.key === "Enter" && r.trim() ? (a.preventDefault(),
        e.includes(r.trim()) || t([...e, r.trim()]),
        s("")) : a.key === "Backspace" && !r && e.length > 0 && t(e.slice(0, -1))
    }
      , o = a => {
        t(e.filter( (l, u) => u !== a))
    }
    ;
    return c.jsxs("div", {
        className: "flex flex-wrap gap-2 p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700",
        children: [e.map( (a, l) => c.jsxs("span", {
            className: "inline-flex items-center gap-1 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm",
            children: [a, c.jsx("button", {
                type: "button",
                onClick: () => o(l),
                className: "hover:bg-primary-200 dark:hover:bg-primary-800/50 rounded-full p-0.5",
                "aria-label": `Remove ${a}`,
                children: c.jsx(gi, {
                    className: "w-3 h-3"
                })
            })]
        }, l)), c.jsx("input", {
            type: "text",
            value: r,
            onChange: a => s(a.target.value),
            onKeyDown: i,
            placeholder: n,
            className: "flex-1 min-w-[120px] outline-none bg-transparent text-gray-900 dark:text-white"
        })]
    })
}
function OT({value: e, onChange: t}) {
    const [n,r] = b.useState(typeof e == "string" ? e : null)
      , [s,i] = b.useState(null)
      , o = l => {
        var f;
        const u = (f = l.target.files) == null ? void 0 : f[0];
        if (i(null),
        u) {
            if (u.size > 5 * 1024 * 1024) {
                i("File size must be less than 5MB");
                return
            }
            const d = new FileReader;
            d.onloadend = () => {
                r(d.result)
            }
            ,
            d.readAsDataURL(u),
            t(u)
        }
    }
      , a = () => {
        r(null),
        t(null)
    }
    ;
    return c.jsxs("div", {
        children: [n ? c.jsxs("div", {
            className: "relative w-full h-48 rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600",
            children: [c.jsx("img", {
                src: n,
                alt: "Preview",
                className: "w-full h-full object-cover"
            }), c.jsx("button", {
                type: "button",
                onClick: a,
                className: "absolute top-2 right-2 p-2 bg-red-600 hover:bg-red-700 text-white rounded-full transition-colors",
                "aria-label": "Remove image",
                children: c.jsx(gi, {
                    className: "w-4 h-4"
                })
            })]
        }) : c.jsxs("label", {
            className: "flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-primary-500 dark:hover:border-primary-400 transition-colors bg-gray-50 dark:bg-gray-800",
            children: [c.jsx(lT, {
                className: "w-12 h-12 text-gray-400 mb-2"
            }), c.jsx("span", {
                className: "text-sm text-gray-600 dark:text-gray-400",
                children: "Click to upload image (max 5MB)"
            }), c.jsx("input", {
                type: "file",
                accept: "image/*",
                onChange: o,
                className: "hidden"
            })]
        }), s && c.jsx("p", {
            className: "text-sm text-red-600 dark:text-red-400 mt-2",
            children: s
        })]
    })
}
function VT() {
    const {projects: e, categories: t, refetchProjects: n} = Ke()
      , [r,s] = b.useState("")
      , [i,o] = b.useState(null)
      , [a,l] = b.useState(!1)
      , [u,f] = b.useState(null)
      , [d,h] = b.useState(null)
      , [y,x] = b.useState({
        title: "",
        description: "",
        tech_stack: [],
        category: 0,
        image: null,
        github_link: "",
        demo_link: "",
        youtube_link: ""
    })
      , g = e.filter(w => {
        const S = w.title.toLowerCase().includes(r.toLowerCase())
          , N = i ? w.category === i : !0;
        return S && N
    }
    )
      , k = w => {
        var S;
        w ? (f(w),
        x({
            title: w.title,
            description: w.description,
            tech_stack: w.tech_stack,
            category: w.category,
            image: null,
            github_link: w.github_link || "",
            demo_link: w.demo_link || "",
            youtube_link: w.youtube_link || ""
        })) : (f(null),
        x({
            title: "",
            description: "",
            tech_stack: [],
            category: ((S = t[0]) == null ? void 0 : S.id) || 0,
            image: null,
            github_link: "",
            demo_link: "",
            youtube_link: ""
        })),
        l(!0)
    }
      , p = () => {
        l(!1),
        f(null)
    }
      , m = async w => {
        w.preventDefault();
        const S = new FormData;
        S.append("title", y.title),
        S.append("description", y.description),
        S.append("tech_stack", JSON.stringify(y.tech_stack)),
        S.append("category", y.category.toString()),
        y.image && S.append("image", y.image),
        y.github_link && S.append("github_link", y.github_link),
        y.demo_link && S.append("demo_link", y.demo_link),
        y.youtube_link && S.append("youtube_link", y.youtube_link);
        try {
            u ? (await ke.updateProject(u.id, S),
            X.success("Project updated successfully")) : (await ke.createProject(S),
            X.success("Project created successfully")),
            await n(),
            p()
        } catch {
            X.error("Failed to save project")
        }
    }
      , v = async w => {
        try {
            await ke.deleteProject(w),
            X.success("Project deleted successfully"),
            await n()
        } catch {
            X.error("Failed to delete project")
        }
    }
    ;
    return c.jsxs("div", {
        children: [c.jsxs("div", {
            className: "flex items-center justify-between mb-8",
            children: [c.jsxs("div", {
                children: [c.jsx("h1", {
                    className: "text-3xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                    children: "Projects Manager"
                }), c.jsx("p", {
                    className: "text-gray-600 dark:text-gray-400",
                    children: "Manage your portfolio projects"
                })]
            }), c.jsxs("button", {
                onClick: () => k(),
                className: "flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors",
                children: [c.jsx(ga, {
                    className: "w-5 h-5"
                }), "Add Project"]
            })]
        }), c.jsx("div", {
            className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden mb-6",
            children: c.jsxs("div", {
                className: "p-4 flex flex-col sm:flex-row gap-4",
                children: [c.jsxs("div", {
                    className: "flex-1 relative",
                    children: [c.jsx(Yj, {
                        className: "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                    }), c.jsx("input", {
                        type: "text",
                        value: r,
                        onChange: w => s(w.target.value),
                        placeholder: "Search projects...",
                        className: "w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("select", {
                    value: i || "",
                    onChange: w => o(w.target.value ? Number(w.target.value) : null),
                    className: "px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white",
                    children: [c.jsx("option", {
                        value: "",
                        children: "All Categories"
                    }), t.map(w => c.jsx("option", {
                        value: w.id,
                        children: w.name
                    }, w.id))]
                })]
            })
        }), c.jsx("div", {
            className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden",
            children: c.jsx("div", {
                className: "overflow-x-auto",
                children: c.jsxs("table", {
                    className: "w-full",
                    children: [c.jsx("thead", {
                        className: "bg-gray-50 dark:bg-gray-900",
                        children: c.jsxs("tr", {
                            children: [c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Project"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Category"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Tech Stack"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Actions"
                            })]
                        })
                    }), c.jsx("tbody", {
                        className: "divide-y divide-gray-200 dark:divide-gray-700",
                        children: g.map(w => c.jsxs("tr", {
                            className: "hover:bg-gray-50 dark:hover:bg-gray-700",
                            children: [c.jsx("td", {
                                className: "px-6 py-4",
                                children: c.jsxs("div", {
                                    className: "flex items-center gap-3",
                                    children: [c.jsx("img", {
                                        src: w.image,
                                        alt: w.title,
                                        className: "w-12 h-12 rounded-lg object-cover"
                                    }), c.jsxs("div", {
                                        children: [c.jsx("p", {
                                            className: "text-sm font-medium text-gray-900 dark:text-white",
                                            children: w.title
                                        }), c.jsx("p", {
                                            className: "text-sm text-gray-600 dark:text-gray-400 line-clamp-1",
                                            children: w.description
                                        })]
                                    })]
                                })
                            }), c.jsx("td", {
                                className: "px-6 py-4 text-sm text-gray-600 dark:text-gray-400",
                                children: w.categoryName
                            }), c.jsx("td", {
                                className: "px-6 py-4",
                                children: c.jsxs("div", {
                                    className: "flex flex-wrap gap-1",
                                    children: [w.tech_stack.slice(0, 2).map(S => c.jsx("span", {
                                        className: "px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded text-xs",
                                        children: S
                                    }, S)), w.tech_stack.length > 2 && c.jsxs("span", {
                                        className: "px-2 py-1 text-gray-500 dark:text-gray-400 text-xs",
                                        children: ["+", w.tech_stack.length - 2]
                                    })]
                                })
                            }), c.jsx("td", {
                                className: "px-6 py-4 text-right",
                                children: c.jsxs("div", {
                                    className: "flex items-center justify-end gap-2",
                                    children: [c.jsx("button", {
                                        onClick: () => k(w),
                                        className: "p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors",
                                        "aria-label": "Edit project",
                                        children: c.jsx(ya, {
                                            className: "w-4 h-4 text-gray-600 dark:text-gray-400"
                                        })
                                    }), c.jsx("button", {
                                        onClick: () => h(w.id),
                                        className: "p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors",
                                        "aria-label": "Delete project",
                                        children: c.jsx(xa, {
                                            className: "w-4 h-4 text-red-600 dark:text-red-400"
                                        })
                                    })]
                                })
                            })]
                        }, w.id))
                    })]
                })
            })
        }), c.jsx(va, {
            isOpen: a,
            onClose: p,
            title: u ? "Edit Project" : "Add Project",
            children: c.jsxs("form", {
                onSubmit: m,
                className: "space-y-6",
                children: [c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Title"
                    }), c.jsx("input", {
                        type: "text",
                        value: y.title,
                        onChange: w => x({
                            ...y,
                            title: w.target.value
                        }),
                        required: !0,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Description"
                    }), c.jsx("textarea", {
                        value: y.description,
                        onChange: w => x({
                            ...y,
                            description: w.target.value
                        }),
                        required: !0,
                        rows: 3,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white resize-none"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Category"
                    }), c.jsx("select", {
                        value: y.category,
                        onChange: w => x({
                            ...y,
                            category: Number(w.target.value)
                        }),
                        required: !0,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white",
                        children: t.map(w => c.jsx("option", {
                            value: w.id,
                            children: w.name
                        }, w.id))
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Tech Stack"
                    }), c.jsx(gx, {
                        tags: y.tech_stack,
                        onChange: w => x({
                            ...y,
                            tech_stack: w
                        }),
                        placeholder: "Add technology..."
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Project Image"
                    }), c.jsx(OT, {
                        value: (u == null ? void 0 : u.image) || y.image,
                        onChange: w => x({
                            ...y,
                            image: w
                        })
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "GitHub Link"
                    }), c.jsx("input", {
                        type: "url",
                        value: y.github_link,
                        onChange: w => x({
                            ...y,
                            github_link: w.target.value
                        }),
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Demo Link"
                    }), c.jsx("input", {
                        type: "url",
                        value: y.demo_link,
                        onChange: w => x({
                            ...y,
                            demo_link: w.target.value
                        }),
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "YouTube Link"
                    }), c.jsx("input", {
                        type: "url",
                        value: y.youtube_link,
                        onChange: w => x({
                            ...y,
                            youtube_link: w.target.value
                        }),
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    className: "flex gap-3 justify-end",
                    children: [c.jsx("button", {
                        type: "button",
                        onClick: p,
                        className: "px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
                        children: "Cancel"
                    }), c.jsx("button", {
                        type: "submit",
                        className: "px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors",
                        children: u ? "Update" : "Create"
                    })]
                })]
            })
        }), c.jsx(wa, {
            isOpen: d !== null,
            onClose: () => h(null),
            onConfirm: () => {
                d && v(d)
            }
            ,
            title: "Delete Project",
            message: "Are you sure you want to delete this project? This action cannot be undone."
        })]
    })
}
function IT() {
    const {categories: e, refetchCategories: t} = Ke()
      , [n,r] = b.useState(!1)
      , [s,i] = b.useState(null)
      , [o,a] = b.useState(null)
      , [l,u] = b.useState({
        name: "",
        slug: ""
    })
      , f = g => g.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
      , d = g => {
        g ? (i(g),
        u({
            name: g.name,
            slug: g.slug
        })) : (i(null),
        u({
            name: "",
            slug: ""
        })),
        r(!0)
    }
      , h = () => {
        r(!1),
        i(null)
    }
      , y = async g => {
        g.preventDefault();
        try {
            s ? (await ke.updateCategory(s.id, l),
            X.success("Category updated successfully")) : (await ke.createCategory(l),
            X.success("Category created successfully")),
            await t(),
            h()
        } catch {
            X.error("Failed to save category")
        }
    }
      , x = async g => {
        try {
            await ke.deleteCategory(g),
            X.success("Category deleted successfully"),
            await t()
        } catch {
            X.error("Failed to delete category")
        }
    }
    ;
    return c.jsxs("div", {
        children: [c.jsxs("div", {
            className: "flex items-center justify-between mb-8",
            children: [c.jsxs("div", {
                children: [c.jsx("h1", {
                    className: "text-3xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                    children: "Categories Manager"
                }), c.jsx("p", {
                    className: "text-gray-600 dark:text-gray-400",
                    children: "Manage project categories"
                })]
            }), c.jsxs("button", {
                onClick: () => d(),
                className: "flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors",
                children: [c.jsx(ga, {
                    className: "w-5 h-5"
                }), "Add Category"]
            })]
        }), c.jsx("div", {
            className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden",
            children: c.jsx("div", {
                className: "overflow-x-auto",
                children: c.jsxs("table", {
                    className: "w-full",
                    children: [c.jsx("thead", {
                        className: "bg-gray-50 dark:bg-gray-900",
                        children: c.jsxs("tr", {
                            children: [c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Name"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Slug"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Actions"
                            })]
                        })
                    }), c.jsx("tbody", {
                        className: "divide-y divide-gray-200 dark:divide-gray-700",
                        children: e.map(g => c.jsxs("tr", {
                            className: "hover:bg-gray-50 dark:hover:bg-gray-700",
                            children: [c.jsx("td", {
                                className: "px-6 py-4 text-sm font-medium text-gray-900 dark:text-white",
                                children: g.name
                            }), c.jsx("td", {
                                className: "px-6 py-4 text-sm text-gray-600 dark:text-gray-400",
                                children: g.slug
                            }), c.jsx("td", {
                                className: "px-6 py-4 text-right",
                                children: c.jsxs("div", {
                                    className: "flex items-center justify-end gap-2",
                                    children: [c.jsx("button", {
                                        onClick: () => d(g),
                                        className: "p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors",
                                        "aria-label": "Edit category",
                                        children: c.jsx(ya, {
                                            className: "w-4 h-4 text-gray-600 dark:text-gray-400"
                                        })
                                    }), c.jsx("button", {
                                        onClick: () => a(g.id),
                                        className: "p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors",
                                        "aria-label": "Delete category",
                                        children: c.jsx(xa, {
                                            className: "w-4 h-4 text-red-600 dark:text-red-400"
                                        })
                                    })]
                                })
                            })]
                        }, g.id))
                    })]
                })
            })
        }), c.jsx(va, {
            isOpen: n,
            onClose: h,
            title: s ? "Edit Category" : "Add Category",
            children: c.jsxs("form", {
                onSubmit: y,
                className: "space-y-6",
                children: [c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Name"
                    }), c.jsx("input", {
                        type: "text",
                        value: l.name,
                        onChange: g => {
                            const k = g.target.value;
                            u({
                                name: k,
                                slug: f(k)
                            })
                        }
                        ,
                        required: !0,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Slug"
                    }), c.jsx("input", {
                        type: "text",
                        value: l.slug,
                        onChange: g => u({
                            ...l,
                            slug: g.target.value
                        }),
                        required: !0,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    className: "flex gap-3 justify-end",
                    children: [c.jsx("button", {
                        type: "button",
                        onClick: h,
                        className: "px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
                        children: "Cancel"
                    }), c.jsx("button", {
                        type: "submit",
                        className: "px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors",
                        children: s ? "Update" : "Create"
                    })]
                })]
            })
        }), c.jsx(wa, {
            isOpen: o !== null,
            onClose: () => a(null),
            onConfirm: () => {
                o && x(o)
            }
            ,
            title: "Delete Category",
            message: "Are you sure you want to delete this category? This action cannot be undone."
        })]
    })
}
function FT() {
    const {skills: e, categories: t, refetchSkills: n} = Ke()
      , [r,s] = b.useState(!1)
      , [i,o] = b.useState(null)
      , [a,l] = b.useState(null)
      , [u,f] = b.useState({
        name: "",
        category: 0,
        proficiency: 50
    })
      , d = g => {
        var k;
        g ? (o(g),
        f({
            name: g.name,
            category: g.category,
            proficiency: g.proficiency
        })) : (o(null),
        f({
            name: "",
            category: ((k = t[0]) == null ? void 0 : k.id) || 0,
            proficiency: 50
        })),
        s(!0)
    }
      , h = () => {
        s(!1),
        o(null)
    }
      , y = async g => {
        g.preventDefault();
        try {
            i ? (await ke.updateSkill(i.id, u),
            X.success("Skill updated successfully")) : (await ke.createSkill(u),
            X.success("Skill created successfully")),
            await n(),
            h()
        } catch {
            X.error("Failed to save skill")
        }
    }
      , x = async g => {
        try {
            await ke.deleteSkill(g),
            X.success("Skill deleted successfully"),
            await n()
        } catch {
            X.error("Failed to delete skill")
        }
    }
    ;
    return c.jsxs("div", {
        children: [c.jsxs("div", {
            className: "flex items-center justify-between mb-8",
            children: [c.jsxs("div", {
                children: [c.jsx("h1", {
                    className: "text-3xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                    children: "Skills Manager"
                }), c.jsx("p", {
                    className: "text-gray-600 dark:text-gray-400",
                    children: "Manage your skills and proficiency levels"
                })]
            }), c.jsxs("button", {
                onClick: () => d(),
                className: "flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors",
                children: [c.jsx(ga, {
                    className: "w-5 h-5"
                }), "Add Skill"]
            })]
        }), c.jsx("div", {
            className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden",
            children: c.jsx("div", {
                className: "overflow-x-auto",
                children: c.jsxs("table", {
                    className: "w-full",
                    children: [c.jsx("thead", {
                        className: "bg-gray-50 dark:bg-gray-900",
                        children: c.jsxs("tr", {
                            children: [c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Skill"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Category"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Proficiency"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Actions"
                            })]
                        })
                    }), c.jsx("tbody", {
                        className: "divide-y divide-gray-200 dark:divide-gray-700",
                        children: e.map(g => c.jsxs("tr", {
                            className: "hover:bg-gray-50 dark:hover:bg-gray-700",
                            children: [c.jsx("td", {
                                className: "px-6 py-4 text-sm font-medium text-gray-900 dark:text-white",
                                children: g.name
                            }), c.jsx("td", {
                                className: "px-6 py-4 text-sm text-gray-600 dark:text-gray-400",
                                children: g.categoryName
                            }), c.jsx("td", {
                                className: "px-6 py-4",
                                children: c.jsxs("div", {
                                    className: "flex items-center gap-3",
                                    children: [c.jsx("div", {
                                        className: "flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 max-w-[200px]",
                                        children: c.jsx("div", {
                                            className: "h-full bg-primary-600 dark:bg-primary-500 rounded-full",
                                            style: {
                                                width: `${g.proficiency}%`
                                            }
                                        })
                                    }), c.jsxs("span", {
                                        className: "text-sm text-gray-600 dark:text-gray-400 min-w-[40px]",
                                        children: [g.proficiency, "%"]
                                    })]
                                })
                            }), c.jsx("td", {
                                className: "px-6 py-4 text-right",
                                children: c.jsxs("div", {
                                    className: "flex items-center justify-end gap-2",
                                    children: [c.jsx("button", {
                                        onClick: () => d(g),
                                        className: "p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors",
                                        "aria-label": "Edit skill",
                                        children: c.jsx(ya, {
                                            className: "w-4 h-4 text-gray-600 dark:text-gray-400"
                                        })
                                    }), c.jsx("button", {
                                        onClick: () => l(g.id),
                                        className: "p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors",
                                        "aria-label": "Delete skill",
                                        children: c.jsx(xa, {
                                            className: "w-4 h-4 text-red-600 dark:text-red-400"
                                        })
                                    })]
                                })
                            })]
                        }, g.id))
                    })]
                })
            })
        }), c.jsx(va, {
            isOpen: r,
            onClose: h,
            title: i ? "Edit Skill" : "Add Skill",
            children: c.jsxs("form", {
                onSubmit: y,
                className: "space-y-6",
                children: [c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Skill Name"
                    }), c.jsx("input", {
                        type: "text",
                        value: u.name,
                        onChange: g => f({
                            ...u,
                            name: g.target.value
                        }),
                        required: !0,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Category"
                    }), c.jsx("select", {
                        value: u.category,
                        onChange: g => f({
                            ...u,
                            category: Number(g.target.value)
                        }),
                        required: !0,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white",
                        children: t.map(g => c.jsx("option", {
                            value: g.id,
                            children: g.name
                        }, g.id))
                    })]
                }), c.jsxs("div", {
                    children: [c.jsxs("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: ["Proficiency: ", u.proficiency, "%"]
                    }), c.jsx("input", {
                        type: "range",
                        min: "0",
                        max: "100",
                        step: "5",
                        value: u.proficiency,
                        onChange: g => f({
                            ...u,
                            proficiency: Number(g.target.value)
                        }),
                        className: "w-full"
                    })]
                }), c.jsxs("div", {
                    className: "flex gap-3 justify-end",
                    children: [c.jsx("button", {
                        type: "button",
                        onClick: h,
                        className: "px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
                        children: "Cancel"
                    }), c.jsx("button", {
                        type: "submit",
                        className: "px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors",
                        children: i ? "Update" : "Create"
                    })]
                })]
            })
        }), c.jsx(wa, {
            isOpen: a !== null,
            onClose: () => l(null),
            onConfirm: () => {
                a && x(a)
            }
            ,
            title: "Delete Skill",
            message: "Are you sure you want to delete this skill? This action cannot be undone."
        })]
    })
}
const BT = e => {
    if (Array.isArray(e))
        return e.filter(t => typeof t == "string");
    if (typeof e == "string")
        try {
            const t = JSON.parse(e);
            if (Array.isArray(t))
                return t.filter(n => typeof n == "string")
        } catch {
            return e.split(",").map(t => t.trim()).filter(Boolean)
        }
    return []
}
  , Dp = e => e.issuer || e.issuing_organization || e.organization || ""
  , zT = e => e.certificate_url || e.certificate || e.certificate_file || e.image || ""
  , UT = e => e.website_url || e.website_link || e.credential_url || e.link || "";
function $T() {
    const {certifications: e, refetchCertifications: t} = Ke()
      , [n,r] = b.useState(!1)
      , [s,i] = b.useState(null)
      , [o,a] = b.useState(null)
      , [l,u] = b.useState({
        title: "",
        issuer: "",
        date: "",
        description: "",
        skills: [],
        certificate_url: "",
        website_url: "",
        image: null
    })
      , f = x => {
        x ? (i(x),
        u({
            title: x.title || x.name || "",
            issuer: Dp(x),
            date: x.date || x.issue_date || x.issued_at || x.created_at || "",
            description: x.description || "",
            skills: BT(x.skills),
            certificate_url: zT(x),
            website_url: UT(x),
            image: null
        })) : (i(null),
        u({
            title: "",
            issuer: "",
            date: "",
            description: "",
            skills: [],
            certificate_url: "",
            website_url: "",
            image: null
        })),
        r(!0)
    }
      , d = () => {
        r(!1),
        i(null)
    }
      , h = async x => {
        x.preventDefault();
        const g = new FormData;
        g.append("title", l.title),
        g.append("issuer", l.issuer),
        g.append("date", l.date),
        g.append("description", l.description),
        g.append("skills", JSON.stringify(l.skills)),
        g.append("certificate_url", l.certificate_url),
        g.append("website_url", l.website_url),
        l.image && g.append("image", l.image);
        try {
            s ? (await ke.updateCertification(s.id, g),
            X.success("Certification updated successfully")) : (await ke.createCertification(g),
            X.success("Certification created successfully")),
            await t(),
            d()
        } catch {
            X.error("Failed to save certification")
        }
    }
      , y = async x => {
        try {
            await ke.deleteCertification(x),
            X.success("Certification deleted successfully"),
            await t()
        } catch {
            X.error("Failed to delete certification")
        }
    }
    ;
    return c.jsxs("div", {
        children: [c.jsxs("div", {
            className: "flex items-center justify-between mb-8",
            children: [c.jsxs("div", {
                children: [c.jsx("h1", {
                    className: "text-3xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                    children: "Certifications Manager"
                }), c.jsx("p", {
                    className: "text-gray-600 dark:text-gray-400",
                    children: "Manage your credentials and certificates"
                })]
            }), c.jsxs("button", {
                onClick: () => f(),
                className: "flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors",
                children: [c.jsx(ga, {
                    className: "w-5 h-5"
                }), "Add Certification"]
            })]
        }), c.jsx("div", {
            className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden",
            children: c.jsx("div", {
                className: "overflow-x-auto",
                children: c.jsxs("table", {
                    className: "w-full",
                    children: [c.jsx("thead", {
                        className: "bg-gray-50 dark:bg-gray-900",
                        children: c.jsxs("tr", {
                            children: [c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Image"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Certification"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Issuer"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Date"
                            }), c.jsx("th", {
                                className: "px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider",
                                children: "Actions"
                            })]
                        })
                    }), c.jsx("tbody", {
                        className: "divide-y divide-gray-200 dark:divide-gray-700",
                        children: e.map(x => c.jsxs("tr", {
                            className: "hover:bg-gray-50 dark:hover:bg-gray-700",
                            children: [c.jsx("td", {
                                className: "px-6 py-4",
                                children: x.image ? c.jsx("img", {
                                    src: x.image,
                                    alt: x.title,
                                    className: "w-10 h-10 object-cover rounded border"
                                }) : c.jsx("span", {
                                    className: "text-xs text-gray-400",
                                    children: "—"
                                })
                            }), c.jsx("td", {
                                className: "px-6 py-4 text-sm font-medium text-gray-900 dark:text-white",
                                children: x.title || x.name || "Untitled"
                            }), c.jsx("td", {
                                className: "px-6 py-4 text-sm text-gray-600 dark:text-gray-400",
                                children: Dp(x) || "Unknown"
                            }), c.jsx("td", {
                                className: "px-6 py-4 text-sm text-gray-600 dark:text-gray-400",
                                children: x.date || x.issue_date || x.issued_at || x.created_at || "—"
                            }), c.jsx("td", {
                                className: "px-6 py-4 text-right",
                                children: c.jsxs("div", {
                                    className: "flex items-center justify-end gap-2",
                                    children: [c.jsx("button", {
                                        onClick: () => f(x),
                                        className: "p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors",
                                        "aria-label": "Edit certification",
                                        children: c.jsx(ya, {
                                            className: "w-4 h-4 text-gray-600 dark:text-gray-400"
                                        })
                                    }), c.jsx("button", {
                                        onClick: () => a(x.id),
                                        className: "p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors",
                                        "aria-label": "Delete certification",
                                        children: c.jsx(xa, {
                                            className: "w-4 h-4 text-red-600 dark:text-red-400"
                                        })
                                    })]
                                })
                            })]
                        }, x.id))
                    })]
                })
            })
        }), c.jsx(va, {
            isOpen: n,
            onClose: d,
            title: s ? "Edit Certification" : "Add Certification",
            children: c.jsxs("form", {
                onSubmit: h,
                className: "space-y-6",
                children: [c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Title"
                    }), c.jsx("input", {
                        type: "text",
                        value: l.title,
                        onChange: x => u({
                            ...l,
                            title: x.target.value
                        }),
                        required: !0,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Issuer"
                    }), c.jsx("input", {
                        type: "text",
                        value: l.issuer,
                        onChange: x => u({
                            ...l,
                            issuer: x.target.value
                        }),
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Date"
                    }), c.jsx("input", {
                        type: "date",
                        value: l.date,
                        onChange: x => u({
                            ...l,
                            date: x.target.value
                        }),
                        placeholder: "YYYY-MM-DD or Month Year",
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Description"
                    }), c.jsx("textarea", {
                        value: l.description,
                        onChange: x => u({
                            ...l,
                            description: x.target.value
                        }),
                        rows: 4,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Skills"
                    }), c.jsx(gx, {
                        tags: l.skills,
                        onChange: x => u({
                            ...l,
                            skills: x
                        }),
                        placeholder: "Press Enter to add skill"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Certificate URL"
                    }), c.jsx("input", {
                        type: "url",
                        value: l.certificate_url,
                        onChange: x => u({
                            ...l,
                            certificate_url: x.target.value
                        }),
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Image upload"
                    }), c.jsx("input", {
                        type: "file",
                        accept: "image/*",
                        onChange: x => {
                            var g;
                            return u({
                                ...l,
                                image: ((g = x.target.files) == null ? void 0 : g[0]) || null
                            })
                        }
                        ,
                        className: "w-full text-sm text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    className: "flex gap-3 justify-end",
                    children: [c.jsx("button", {
                        type: "button",
                        onClick: d,
                        className: "px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
                        children: "Cancel"
                    }), c.jsx("button", {
                        type: "submit",
                        className: "px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors",
                        children: s ? "Update" : "Create"
                    })]
                })]
            })
        }), c.jsx(wa, {
            isOpen: o !== null,
            onClose: () => a(null),
            onConfirm: () => {
                o && y(o)
            }
            ,
            title: "Delete Certification",
            message: "Are you sure you want to delete this certification? This action cannot be undone."
        })]
    })
}
function HT() {
    const {content: e, refetchContent: t} = Ke()
      , [n,r] = b.useState({
        heroName: "",
        heroTitle: "",
        heroTagline: "",
        aboutText: "",
        contactEmail: "",
        location: "",
        socialLinks: {
            github: "",
            linkedin: "",
            twitter: "",
            youtube: "",
            instagram: "",
            facebook: "",
            telegram: "",
            discord: "",
            website: ""
        }
    });
    b.useEffect( () => {
        e && r(e)
    }
    , [e]);
    const s = async i => {
        i.preventDefault();
        try {
            await ke.updateContent(n),
            X.success("Content updated successfully"),
            await t()
        } catch {
            X.error("Failed to update content")
        }
    }
    ;
    return c.jsxs("div", {
        children: [c.jsxs("div", {
            className: "mb-8",
            children: [c.jsx("h1", {
                className: "text-3xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                children: "Content Manager"
            }), c.jsx("p", {
                className: "text-gray-600 dark:text-gray-400",
                children: "Manage your portfolio content and social links"
            })]
        }), c.jsxs("form", {
            onSubmit: s,
            className: "space-y-8",
            children: [c.jsxs("div", {
                className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6",
                children: [c.jsx("h2", {
                    className: "text-xl font-heading font-bold text-gray-900 dark:text-white mb-6",
                    children: "Hero Section"
                }), c.jsxs("div", {
                    className: "space-y-4",
                    children: [c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                            children: "Name"
                        }), c.jsx("input", {
                            type: "text",
                            value: n.heroName,
                            onChange: i => r({
                                ...n,
                                heroName: i.target.value
                            }),
                            required: !0,
                            className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                            children: "Title"
                        }), c.jsx("input", {
                            type: "text",
                            value: n.heroTitle,
                            onChange: i => r({
                                ...n,
                                heroTitle: i.target.value
                            }),
                            required: !0,
                            className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                            children: "Tagline"
                        }), c.jsx("input", {
                            type: "text",
                            value: n.heroTagline,
                            onChange: i => r({
                                ...n,
                                heroTagline: i.target.value
                            }),
                            required: !0,
                            className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                        })]
                    })]
                })]
            }), c.jsxs("div", {
                className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6",
                children: [c.jsx("h2", {
                    className: "text-xl font-heading font-bold text-gray-900 dark:text-white mb-6",
                    children: "About Section"
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "About Text"
                    }), c.jsx("textarea", {
                        value: n.aboutText,
                        onChange: i => r({
                            ...n,
                            aboutText: i.target.value
                        }),
                        required: !0,
                        rows: 5,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white resize-none"
                    })]
                })]
            }), c.jsxs("div", {
                className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6",
                children: [c.jsx("h2", {
                    className: "text-xl font-heading font-bold text-gray-900 dark:text-white mb-6",
                    children: "Contact Information"
                }), c.jsxs("div", {
                    className: "space-y-4",
                    children: [c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                            children: "Email"
                        }), c.jsx("input", {
                            type: "email",
                            value: n.contactEmail,
                            onChange: i => r({
                                ...n,
                                contactEmail: i.target.value
                            }),
                            required: !0,
                            className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                            children: "Location"
                        }), c.jsx("input", {
                            type: "text",
                            value: n.location,
                            onChange: i => r({
                                ...n,
                                location: i.target.value
                            }),
                            className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                        })]
                    })]
                })]
            }), c.jsxs("div", {
                className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6",
                children: [c.jsx("h2", {
                    className: "text-xl font-heading font-bold text-gray-900 dark:text-white mb-6",
                    children: "Social Links"
                }), c.jsx("div", {
                    className: "grid md:grid-cols-2 gap-4",
                    children: Object.keys(n.socialLinks).map(i => c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 capitalize",
                            children: i
                        }), c.jsx("input", {
                            type: "url",
                            value: n.socialLinks[i] || "",
                            onChange: o => r({
                                ...n,
                                socialLinks: {
                                    ...n.socialLinks,
                                    [i]: o.target.value
                                }
                            }),
                            className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                        })]
                    }, i))
                })]
            }), c.jsx("div", {
                className: "flex justify-end",
                children: c.jsx("button", {
                    type: "submit",
                    className: "px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors",
                    children: "Save Changes"
                })
            })]
        })]
    })
}
function WT() {
    const e = Qr()
      , [t,n] = b.useState({
        old_password: "",
        new_password: "",
        confirm_password: ""
    })
      , [r,s] = b.useState(!1)
      , i = async o => {
        if (o.preventDefault(),
        t.new_password.length < 8) {
            X.error("New password must be at least 8 characters");
            return
        }
        if (t.new_password !== t.confirm_password) {
            X.error("Passwords do not match");
            return
        }
        s(!0);
        try {
            await ke.changePassword({
                old_password: t.old_password,
                new_password: t.new_password
            }),
            X.success("Password changed successfully"),
            e("/admin")
        } catch {
            X.error("Failed to change password")
        } finally {
            s(!1)
        }
    }
    ;
    return c.jsxs("div", {
        className: "max-w-2xl mx-auto",
        children: [c.jsxs("div", {
            className: "mb-8",
            children: [c.jsx("h1", {
                className: "text-3xl font-heading font-bold text-gray-900 dark:text-white mb-2",
                children: "Change Password"
            }), c.jsx("p", {
                className: "text-gray-600 dark:text-gray-400",
                children: "Update your account password"
            })]
        }), c.jsxs("div", {
            className: "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6",
            children: [c.jsxs("div", {
                className: "flex items-center gap-4 mb-6",
                children: [c.jsx("div", {
                    className: "w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center",
                    children: c.jsx(fx, {
                        className: "w-6 h-6 text-primary-600 dark:text-primary-400"
                    })
                }), c.jsxs("div", {
                    children: [c.jsx("h2", {
                        className: "text-xl font-heading font-bold text-gray-900 dark:text-white",
                        children: "Security Settings"
                    }), c.jsx("p", {
                        className: "text-sm text-gray-600 dark:text-gray-400",
                        children: "Minimum 8 characters required"
                    })]
                })]
            }), c.jsxs("form", {
                onSubmit: i,
                className: "space-y-6",
                children: [c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Current Password"
                    }), c.jsx("input", {
                        type: "password",
                        value: t.old_password,
                        onChange: o => n({
                            ...t,
                            old_password: o.target.value
                        }),
                        required: !0,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "New Password"
                    }), c.jsx("input", {
                        type: "password",
                        value: t.new_password,
                        onChange: o => n({
                            ...t,
                            new_password: o.target.value
                        }),
                        required: !0,
                        minLength: 8,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                        children: "Confirm New Password"
                    }), c.jsx("input", {
                        type: "password",
                        value: t.confirm_password,
                        onChange: o => n({
                            ...t,
                            confirm_password: o.target.value
                        }),
                        required: !0,
                        minLength: 8,
                        className: "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-gray-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    className: "flex gap-3 justify-end pt-4",
                    children: [c.jsx("button", {
                        type: "button",
                        onClick: () => e("/admin"),
                        className: "px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
                        children: "Cancel"
                    }), c.jsx("button", {
                        type: "submit",
                        disabled: r,
                        className: "px-6 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg transition-colors",
                        children: r ? "Updating..." : "Update Password"
                    })]
                })]
            })]
        })]
    })
}
function KT() {
    const {loading: e, error: t, refetchAll: n} = Ke();
    return e ? c.jsx(rj, {}) : t ? c.jsx(mT, {
        message: t,
        onRetry: n
    }) : c.jsxs(X1, {
        children: [c.jsx(mt, {
            path: "/",
            element: c.jsx(AT, {})
        }), c.jsx(mt, {
            path: "/admin/login",
            element: c.jsx(DT, {})
        }), c.jsxs(mt, {
            path: "/admin/*",
            element: c.jsx(_2, {
                children: c.jsx(MT, {})
            }),
            children: [c.jsx(mt, {
                index: !0,
                element: c.jsx(LT, {})
            }), c.jsx(mt, {
                path: "projects",
                element: c.jsx(VT, {})
            }), c.jsx(mt, {
                path: "categories",
                element: c.jsx(IT, {})
            }), c.jsx(mt, {
                path: "skills",
                element: c.jsx(FT, {})
            }), c.jsx(mt, {
                path: "certifications",
                element: c.jsx($T, {})
            }), c.jsx(mt, {
                path: "content",
                element: c.jsx(HT, {})
            }), c.jsx(mt, {
                path: "change-password",
                element: c.jsx(WT, {})
            })]
        }), c.jsx(mt, {
            path: "*",
            element: c.jsx(ig, {
                to: "/",
                replace: !0
            })
        })]
    })
}
function qT() {
    return c.jsx(rk, {
        future: {
            v7_startTransition: !0,
            v7_relativeSplatPath: !0
        },
        children: c.jsx(Mk, {
            children: c.jsx(j2, {
                children: c.jsxs(P2, {
                    children: [c.jsx(KT, {}), c.jsx(Dk, {
                        position: "top-right",
                        richColors: !0
                    })]
                })
            })
        })
    })
}
const Mp = document.getElementById("root");
Mp && G0(Mp).render(c.jsx(qT, {}));
