function Lv(e, t) {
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
function Vp(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var Bp = {
    exports: {}
}
  , Ko = {}
  , zp = {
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
var ri = Symbol.for("react.element")
  , Dv = Symbol.for("react.portal")
  , Ov = Symbol.for("react.fragment")
  , Mv = Symbol.for("react.strict_mode")
  , Iv = Symbol.for("react.profiler")
  , Fv = Symbol.for("react.provider")
  , Vv = Symbol.for("react.context")
  , Bv = Symbol.for("react.forward_ref")
  , zv = Symbol.for("react.suspense")
  , Uv = Symbol.for("react.memo")
  , $v = Symbol.for("react.lazy")
  , Vd = Symbol.iterator;
function Hv(e) {
    return e === null || typeof e != "object" ? null : (e = Vd && e[Vd] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var Up = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , $p = Object.assign
  , Hp = {};
function qr(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Hp,
    this.updater = n || Up
}
qr.prototype.isReactComponent = {};
qr.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
qr.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function Wp() {}
Wp.prototype = qr.prototype;
function $u(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Hp,
    this.updater = n || Up
}
var Hu = $u.prototype = new Wp;
Hu.constructor = $u;
$p(Hu, qr.prototype);
Hu.isPureReactComponent = !0;
var Bd = Array.isArray
  , Kp = Object.prototype.hasOwnProperty
  , Wu = {
    current: null
}
  , qp = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Gp(e, t, n) {
    var r, s = {}, i = null, o = null;
    if (t != null)
        for (r in t.ref !== void 0 && (o = t.ref),
        t.key !== void 0 && (i = "" + t.key),
        t)
            Kp.call(t, r) && !qp.hasOwnProperty(r) && (s[r] = t[r]);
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
        $$typeof: ri,
        type: e,
        key: i,
        ref: o,
        props: s,
        _owner: Wu.current
    }
}
function Wv(e, t) {
    return {
        $$typeof: ri,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function Ku(e) {
    return typeof e == "object" && e !== null && e.$$typeof === ri
}
function Kv(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var zd = /\/+/g;
function _a(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? Kv("" + e.key) : t.toString(36)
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
            case ri:
            case Dv:
                o = !0
            }
        }
    if (o)
        return o = e,
        s = s(o),
        e = r === "" ? "." + _a(o, 0) : r,
        Bd(s) ? (n = "",
        e != null && (n = e.replace(zd, "$&/") + "/"),
        $i(s, t, n, "", function(u) {
            return u
        })) : s != null && (Ku(s) && (s = Wv(s, n + (!s.key || o && o.key === s.key ? "" : ("" + s.key).replace(zd, "$&/") + "/") + e)),
        t.push(s)),
        1;
    if (o = 0,
    r = r === "" ? "." : r + ":",
    Bd(e))
        for (var a = 0; a < e.length; a++) {
            i = e[a];
            var l = r + _a(i, a);
            o += $i(i, t, n, l, s)
        }
    else if (l = Hv(e),
    typeof l == "function")
        for (e = l.call(e),
        a = 0; !(i = e.next()).done; )
            i = i.value,
            l = r + _a(i, a++),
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
function qv(e) {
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
var $e = {
    current: null
}
  , Hi = {
    transition: null
}
  , Gv = {
    ReactCurrentDispatcher: $e,
    ReactCurrentBatchConfig: Hi,
    ReactCurrentOwner: Wu
};
function Yp() {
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
        if (!Ku(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
q.Component = qr;
q.Fragment = Ov;
q.Profiler = Iv;
q.PureComponent = $u;
q.StrictMode = Mv;
q.Suspense = zv;
q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Gv;
q.act = Yp;
q.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = $p({}, e.props)
      , s = e.key
      , i = e.ref
      , o = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (i = t.ref,
        o = Wu.current),
        t.key !== void 0 && (s = "" + t.key),
        e.type && e.type.defaultProps)
            var a = e.type.defaultProps;
        for (l in t)
            Kp.call(t, l) && !qp.hasOwnProperty(l) && (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l])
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
        $$typeof: ri,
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
        $$typeof: Vv,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: Fv,
        _context: e
    },
    e.Consumer = e
}
;
q.createElement = Gp;
q.createFactory = function(e) {
    var t = Gp.bind(null, e);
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
        $$typeof: Bv,
        render: e
    }
}
;
q.isValidElement = Ku;
q.lazy = function(e) {
    return {
        $$typeof: $v,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: qv
    }
}
;
q.memo = function(e, t) {
    return {
        $$typeof: Uv,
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
q.unstable_act = Yp;
q.useCallback = function(e, t) {
    return $e.current.useCallback(e, t)
}
;
q.useContext = function(e) {
    return $e.current.useContext(e)
}
;
q.useDebugValue = function() {}
;
q.useDeferredValue = function(e) {
    return $e.current.useDeferredValue(e)
}
;
q.useEffect = function(e, t) {
    return $e.current.useEffect(e, t)
}
;
q.useId = function() {
    return $e.current.useId()
}
;
q.useImperativeHandle = function(e, t, n) {
    return $e.current.useImperativeHandle(e, t, n)
}
;
q.useInsertionEffect = function(e, t) {
    return $e.current.useInsertionEffect(e, t)
}
;
q.useLayoutEffect = function(e, t) {
    return $e.current.useLayoutEffect(e, t)
}
;
q.useMemo = function(e, t) {
    return $e.current.useMemo(e, t)
}
;
q.useReducer = function(e, t, n) {
    return $e.current.useReducer(e, t, n)
}
;
q.useRef = function(e) {
    return $e.current.useRef(e)
}
;
q.useState = function(e) {
    return $e.current.useState(e)
}
;
q.useSyncExternalStore = function(e, t, n) {
    return $e.current.useSyncExternalStore(e, t, n)
}
;
q.useTransition = function() {
    return $e.current.useTransition()
}
;
q.version = "18.3.1";
zp.exports = q;
var b = zp.exports;
const P = Vp(b)
  , Yv = Lv({
    __proto__: null,
    default: P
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
var Xv = b
  , Qv = Symbol.for("react.element")
  , Jv = Symbol.for("react.fragment")
  , Zv = Object.prototype.hasOwnProperty
  , ex = Xv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , tx = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Xp(e, t, n) {
    var r, s = {}, i = null, o = null;
    n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (o = t.ref);
    for (r in t)
        Zv.call(t, r) && !tx.hasOwnProperty(r) && (s[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            s[r] === void 0 && (s[r] = t[r]);
    return {
        $$typeof: Qv,
        type: e,
        key: i,
        ref: o,
        props: s,
        _owner: ex.current
    }
}
Ko.Fragment = Jv;
Ko.jsx = Xp;
Ko.jsxs = Xp;
Bp.exports = Ko;
var c = Bp.exports
  , Qp = {
    exports: {}
}
  , at = {}
  , Jp = {
    exports: {}
}
  , Zp = {};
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
    function t(R, M) {
        var _ = R.length;
        R.push(M);
        e: for (; 0 < _; ) {
            var W = _ - 1 >>> 1
              , J = R[W];
            if (0 < s(J, M))
                R[W] = M,
                R[_] = J,
                _ = W;
            else
                break e
        }
    }
    function n(R) {
        return R.length === 0 ? null : R[0]
    }
    function r(R) {
        if (R.length === 0)
            return null;
        var M = R[0]
          , _ = R.pop();
        if (_ !== M) {
            R[0] = _;
            e: for (var W = 0, J = R.length, I = J >>> 1; W < I; ) {
                var $ = 2 * (W + 1) - 1
                  , K = R[$]
                  , se = $ + 1
                  , ge = R[se];
                if (0 > s(K, _))
                    se < J && 0 > s(ge, K) ? (R[W] = ge,
                    R[se] = _,
                    W = se) : (R[W] = K,
                    R[$] = _,
                    W = $);
                else if (se < J && 0 > s(ge, _))
                    R[W] = ge,
                    R[se] = _,
                    W = se;
                else
                    break e
            }
        }
        return M
    }
    function s(R, M) {
        var _ = R.sortIndex - M.sortIndex;
        return _ !== 0 ? _ : R.id - M.id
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
      , v = !1
      , x = !1
      , w = typeof setTimeout == "function" ? setTimeout : null
      , p = typeof clearTimeout == "function" ? clearTimeout : null
      , m = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function g(R) {
        for (var M = n(u); M !== null; ) {
            if (M.callback === null)
                r(u);
            else if (M.startTime <= R)
                r(u),
                M.sortIndex = M.expirationTime,
                t(l, M);
            else
                break;
            M = n(u)
        }
    }
    function k(R) {
        if (x = !1,
        g(R),
        !v)
            if (n(l) !== null)
                v = !0,
                H(j);
            else {
                var M = n(u);
                M !== null && U(k, M.startTime - R)
            }
    }
    function j(R, M) {
        v = !1,
        x && (x = !1,
        p(C),
        C = -1),
        y = !0;
        var _ = h;
        try {
            for (g(M),
            d = n(l); d !== null && (!(d.expirationTime > M) || R && !Y()); ) {
                var W = d.callback;
                if (typeof W == "function") {
                    d.callback = null,
                    h = d.priorityLevel;
                    var J = W(d.expirationTime <= M);
                    M = e.unstable_now(),
                    typeof J == "function" ? d.callback = J : d === n(l) && r(l),
                    g(M)
                } else
                    r(l);
                d = n(l)
            }
            if (d !== null)
                var I = !0;
            else {
                var $ = n(u);
                $ !== null && U(k, $.startTime - M),
                I = !1
            }
            return I
        } finally {
            d = null,
            h = _,
            y = !1
        }
    }
    var E = !1
      , S = null
      , C = -1
      , D = 5
      , A = -1;
    function Y() {
        return !(e.unstable_now() - A < D)
    }
    function we() {
        if (S !== null) {
            var R = e.unstable_now();
            A = R;
            var M = !0;
            try {
                M = S(!0, R)
            } finally {
                M ? pe() : (E = !1,
                S = null)
            }
        } else
            E = !1
    }
    var pe;
    if (typeof m == "function")
        pe = function() {
            m(we)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var me = new MessageChannel
          , ut = me.port2;
        me.port1.onmessage = we,
        pe = function() {
            ut.postMessage(null)
        }
    } else
        pe = function() {
            w(we, 0)
        }
        ;
    function H(R) {
        S = R,
        E || (E = !0,
        pe())
    }
    function U(R, M) {
        C = w(function() {
            R(e.unstable_now())
        }, M)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(R) {
        R.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        v || y || (v = !0,
        H(j))
    }
    ,
    e.unstable_forceFrameRate = function(R) {
        0 > R || 125 < R ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : D = 0 < R ? Math.floor(1e3 / R) : 5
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
    e.unstable_next = function(R) {
        switch (h) {
        case 1:
        case 2:
        case 3:
            var M = 3;
            break;
        default:
            M = h
        }
        var _ = h;
        h = M;
        try {
            return R()
        } finally {
            h = _
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(R, M) {
        switch (R) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            R = 3
        }
        var _ = h;
        h = R;
        try {
            return M()
        } finally {
            h = _
        }
    }
    ,
    e.unstable_scheduleCallback = function(R, M, _) {
        var W = e.unstable_now();
        switch (typeof _ == "object" && _ !== null ? (_ = _.delay,
        _ = typeof _ == "number" && 0 < _ ? W + _ : W) : _ = W,
        R) {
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
        return J = _ + J,
        R = {
            id: f++,
            callback: M,
            priorityLevel: R,
            startTime: _,
            expirationTime: J,
            sortIndex: -1
        },
        _ > W ? (R.sortIndex = _,
        t(u, R),
        n(l) === null && R === n(u) && (x ? (p(C),
        C = -1) : x = !0,
        U(k, _ - W))) : (R.sortIndex = J,
        t(l, R),
        v || y || (v = !0,
        H(j))),
        R
    }
    ,
    e.unstable_shouldYield = Y,
    e.unstable_wrapCallback = function(R) {
        var M = h;
        return function() {
            var _ = h;
            h = M;
            try {
                return R.apply(this, arguments)
            } finally {
                h = _
            }
        }
    }
}
)(Zp);
Jp.exports = Zp;
var nx = Jp.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var rx = b
  , it = nx;
function T(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var em = new Set
  , Ls = {};
function rr(e, t) {
    Dr(e, t),
    Dr(e + "Capture", t)
}
function Dr(e, t) {
    for (Ls[e] = t,
    e = 0; e < t.length; e++)
        em.add(t[e])
}
var en = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , bl = Object.prototype.hasOwnProperty
  , sx = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , Ud = {}
  , $d = {};
function ix(e) {
    return bl.call($d, e) ? !0 : bl.call(Ud, e) ? !1 : sx.test(e) ? $d[e] = !0 : (Ud[e] = !0,
    !1)
}
function ox(e, t, n, r) {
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
function ax(e, t, n, r) {
    if (t === null || typeof t > "u" || ox(e, t, n, r))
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
function He(e, t, n, r, s, i, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = s,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = i,
    this.removeEmptyString = o
}
var Re = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Re[e] = new He(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    Re[t] = new He(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Re[e] = new He(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Re[e] = new He(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Re[e] = new He(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Re[e] = new He(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    Re[e] = new He(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    Re[e] = new He(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    Re[e] = new He(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var qu = /[\-:]([a-z])/g;
function Gu(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(qu, Gu);
    Re[t] = new He(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(qu, Gu);
    Re[t] = new He(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(qu, Gu);
    Re[t] = new He(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    Re[e] = new He(e,1,!1,e.toLowerCase(),null,!1,!1)
});
Re.xlinkHref = new He("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    Re[e] = new He(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function Yu(e, t, n, r) {
    var s = Re.hasOwnProperty(t) ? Re[t] : null;
    (s !== null ? s.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (ax(t, n, s, r) && (n = null),
    r || s === null ? ix(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : s.mustUseProperty ? e[s.propertyName] = n === null ? s.type === 3 ? !1 : "" : n : (t = s.attributeName,
    r = s.attributeNamespace,
    n === null ? e.removeAttribute(t) : (s = s.type,
    n = s === 3 || s === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var on = rx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , bi = Symbol.for("react.element")
  , dr = Symbol.for("react.portal")
  , fr = Symbol.for("react.fragment")
  , Xu = Symbol.for("react.strict_mode")
  , kl = Symbol.for("react.profiler")
  , tm = Symbol.for("react.provider")
  , nm = Symbol.for("react.context")
  , Qu = Symbol.for("react.forward_ref")
  , Sl = Symbol.for("react.suspense")
  , Nl = Symbol.for("react.suspense_list")
  , Ju = Symbol.for("react.memo")
  , dn = Symbol.for("react.lazy")
  , rm = Symbol.for("react.offscreen")
  , Hd = Symbol.iterator;
function rs(e) {
    return e === null || typeof e != "object" ? null : (e = Hd && e[Hd] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var ce = Object.assign, Aa;
function hs(e) {
    if (Aa === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            Aa = t && t[1] || ""
        }
    return `
` + Aa + e
}
var La = !1;
function Da(e, t) {
    if (!e || La)
        return "";
    La = !0;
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
        La = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? hs(e) : ""
}
function lx(e) {
    switch (e.tag) {
    case 5:
        return hs(e.type);
    case 16:
        return hs("Lazy");
    case 13:
        return hs("Suspense");
    case 19:
        return hs("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = Da(e.type, !1),
        e;
    case 11:
        return e = Da(e.type.render, !1),
        e;
    case 1:
        return e = Da(e.type, !0),
        e;
    default:
        return ""
    }
}
function jl(e) {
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
    case kl:
        return "Profiler";
    case Xu:
        return "StrictMode";
    case Sl:
        return "Suspense";
    case Nl:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case nm:
            return (e.displayName || "Context") + ".Consumer";
        case tm:
            return (e._context.displayName || "Context") + ".Provider";
        case Qu:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case Ju:
            return t = e.displayName || null,
            t !== null ? t : jl(e.type) || "Memo";
        case dn:
            t = e._payload,
            e = e._init;
            try {
                return jl(e(t))
            } catch {}
        }
    return null
}
function ux(e) {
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
        return jl(t);
    case 8:
        return t === Xu ? "StrictMode" : "Mode";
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
function En(e) {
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
function sm(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function cx(e) {
    var t = sm(e) ? "checked" : "value"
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
function ki(e) {
    e._valueTracker || (e._valueTracker = cx(e))
}
function im(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = sm(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function lo(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function Cl(e, t) {
    var n = t.checked;
    return ce({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function Wd(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = En(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function om(e, t) {
    t = t.checked,
    t != null && Yu(e, "checked", t, !1)
}
function El(e, t) {
    om(e, t);
    var n = En(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? Tl(e, t.type, n) : t.hasOwnProperty("defaultValue") && Tl(e, t.type, En(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function Kd(e, t, n) {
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
function Tl(e, t, n) {
    (t !== "number" || lo(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var ps = Array.isArray;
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
        for (n = "" + En(n),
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
function Pl(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(T(91));
    return ce({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function qd(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(T(92));
            if (ps(n)) {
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
        initialValue: En(n)
    }
}
function am(e, t) {
    var n = En(t.value)
      , r = En(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function Gd(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function lm(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function Rl(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? lm(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Si, um = function(e) {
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
var ws = {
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
  , dx = ["Webkit", "ms", "Moz", "O"];
Object.keys(ws).forEach(function(e) {
    dx.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        ws[t] = ws[e]
    })
});
function cm(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || ws.hasOwnProperty(e) && ws[e] ? ("" + t).trim() : t + "px"
}
function dm(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , s = cm(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, s) : e[n] = s
        }
}
var fx = ce({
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
function _l(e, t) {
    if (t) {
        if (fx[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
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
function Al(e, t) {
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
var Ll = null;
function Zu(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var Dl = null
  , Pr = null
  , Rr = null;
function Yd(e) {
    if (e = oi(e)) {
        if (typeof Dl != "function")
            throw Error(T(280));
        var t = e.stateNode;
        t && (t = Qo(t),
        Dl(e.stateNode, e.type, t))
    }
}
function fm(e) {
    Pr ? Rr ? Rr.push(e) : Rr = [e] : Pr = e
}
function hm() {
    if (Pr) {
        var e = Pr
          , t = Rr;
        if (Rr = Pr = null,
        Yd(e),
        t)
            for (e = 0; e < t.length; e++)
                Yd(t[e])
    }
}
function pm(e, t) {
    return e(t)
}
function mm() {}
var Oa = !1;
function gm(e, t, n) {
    if (Oa)
        return e(t, n);
    Oa = !0;
    try {
        return pm(e, t, n)
    } finally {
        Oa = !1,
        (Pr !== null || Rr !== null) && (mm(),
        hm())
    }
}
function Os(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = Qo(n);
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
var Ol = !1;
if (en)
    try {
        var ss = {};
        Object.defineProperty(ss, "passive", {
            get: function() {
                Ol = !0
            }
        }),
        window.addEventListener("test", ss, ss),
        window.removeEventListener("test", ss, ss)
    } catch {
        Ol = !1
    }
function hx(e, t, n, r, s, i, o, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (f) {
        this.onError(f)
    }
}
var bs = !1
  , uo = null
  , co = !1
  , Ml = null
  , px = {
    onError: function(e) {
        bs = !0,
        uo = e
    }
};
function mx(e, t, n, r, s, i, o, a, l) {
    bs = !1,
    uo = null,
    hx.apply(px, arguments)
}
function gx(e, t, n, r, s, i, o, a, l) {
    if (mx.apply(this, arguments),
    bs) {
        if (bs) {
            var u = uo;
            bs = !1,
            uo = null
        } else
            throw Error(T(198));
        co || (co = !0,
        Ml = u)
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
function ym(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function Xd(e) {
    if (sr(e) !== e)
        throw Error(T(188))
}
function yx(e) {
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
                    return Xd(s),
                    e;
                if (i === r)
                    return Xd(s),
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
function vm(e) {
    return e = yx(e),
    e !== null ? xm(e) : null
}
function xm(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = xm(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var wm = it.unstable_scheduleCallback
  , Qd = it.unstable_cancelCallback
  , vx = it.unstable_shouldYield
  , xx = it.unstable_requestPaint
  , ve = it.unstable_now
  , wx = it.unstable_getCurrentPriorityLevel
  , ec = it.unstable_ImmediatePriority
  , bm = it.unstable_UserBlockingPriority
  , fo = it.unstable_NormalPriority
  , bx = it.unstable_LowPriority
  , km = it.unstable_IdlePriority
  , qo = null
  , Ft = null;
function kx(e) {
    if (Ft && typeof Ft.onCommitFiberRoot == "function")
        try {
            Ft.onCommitFiberRoot(qo, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var Rt = Math.clz32 ? Math.clz32 : jx
  , Sx = Math.log
  , Nx = Math.LN2;
function jx(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (Sx(e) / Nx | 0) | 0
}
var Ni = 64
  , ji = 4194304;
function ms(e) {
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
function ho(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , s = e.suspendedLanes
      , i = e.pingedLanes
      , o = n & 268435455;
    if (o !== 0) {
        var a = o & ~s;
        a !== 0 ? r = ms(a) : (i &= o,
        i !== 0 && (r = ms(i)))
    } else
        o = n & ~s,
        o !== 0 ? r = ms(o) : i !== 0 && (r = ms(i));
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
            n = 31 - Rt(t),
            s = 1 << n,
            r |= e[n],
            t &= ~s;
    return r
}
function Cx(e, t) {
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
function Ex(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, s = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
        var o = 31 - Rt(i)
          , a = 1 << o
          , l = s[o];
        l === -1 ? (!(a & n) || a & r) && (s[o] = Cx(a, t)) : l <= t && (e.expiredLanes |= a),
        i &= ~a
    }
}
function Il(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function Sm() {
    var e = Ni;
    return Ni <<= 1,
    !(Ni & 4194240) && (Ni = 64),
    e
}
function Ma(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function si(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - Rt(t),
    e[t] = n
}
function Tx(e, t) {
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
        var s = 31 - Rt(n)
          , i = 1 << s;
        t[s] = 0,
        r[s] = -1,
        e[s] = -1,
        n &= ~i
    }
}
function tc(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - Rt(n)
          , s = 1 << r;
        s & t | e[r] & t && (e[r] |= t),
        n &= ~s
    }
}
var X = 0;
function Nm(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var jm, nc, Cm, Em, Tm, Fl = !1, Ci = [], vn = null, xn = null, wn = null, Ms = new Map, Is = new Map, hn = [], Px = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Jd(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        vn = null;
        break;
    case "dragenter":
    case "dragleave":
        xn = null;
        break;
    case "mouseover":
    case "mouseout":
        wn = null;
        break;
    case "pointerover":
    case "pointerout":
        Ms.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        Is.delete(t.pointerId)
    }
}
function is(e, t, n, r, s, i) {
    return e === null || e.nativeEvent !== i ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [s]
    },
    t !== null && (t = oi(t),
    t !== null && nc(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    s !== null && t.indexOf(s) === -1 && t.push(s),
    e)
}
function Rx(e, t, n, r, s) {
    switch (t) {
    case "focusin":
        return vn = is(vn, e, t, n, r, s),
        !0;
    case "dragenter":
        return xn = is(xn, e, t, n, r, s),
        !0;
    case "mouseover":
        return wn = is(wn, e, t, n, r, s),
        !0;
    case "pointerover":
        var i = s.pointerId;
        return Ms.set(i, is(Ms.get(i) || null, e, t, n, r, s)),
        !0;
    case "gotpointercapture":
        return i = s.pointerId,
        Is.set(i, is(Is.get(i) || null, e, t, n, r, s)),
        !0
    }
    return !1
}
function Pm(e) {
    var t = Un(e.target);
    if (t !== null) {
        var n = sr(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = ym(n),
                t !== null) {
                    e.blockedOn = t,
                    Tm(e.priority, function() {
                        Cm(n)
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
        var n = Vl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            Ll = r,
            n.target.dispatchEvent(r),
            Ll = null
        } else
            return t = oi(n),
            t !== null && nc(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function Zd(e, t, n) {
    Wi(e) && n.delete(t)
}
function _x() {
    Fl = !1,
    vn !== null && Wi(vn) && (vn = null),
    xn !== null && Wi(xn) && (xn = null),
    wn !== null && Wi(wn) && (wn = null),
    Ms.forEach(Zd),
    Is.forEach(Zd)
}
function os(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    Fl || (Fl = !0,
    it.unstable_scheduleCallback(it.unstable_NormalPriority, _x)))
}
function Fs(e) {
    function t(s) {
        return os(s, e)
    }
    if (0 < Ci.length) {
        os(Ci[0], e);
        for (var n = 1; n < Ci.length; n++) {
            var r = Ci[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (vn !== null && os(vn, e),
    xn !== null && os(xn, e),
    wn !== null && os(wn, e),
    Ms.forEach(t),
    Is.forEach(t),
    n = 0; n < hn.length; n++)
        r = hn[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < hn.length && (n = hn[0],
    n.blockedOn === null); )
        Pm(n),
        n.blockedOn === null && hn.shift()
}
var _r = on.ReactCurrentBatchConfig
  , po = !0;
function Ax(e, t, n, r) {
    var s = X
      , i = _r.transition;
    _r.transition = null;
    try {
        X = 1,
        rc(e, t, n, r)
    } finally {
        X = s,
        _r.transition = i
    }
}
function Lx(e, t, n, r) {
    var s = X
      , i = _r.transition;
    _r.transition = null;
    try {
        X = 4,
        rc(e, t, n, r)
    } finally {
        X = s,
        _r.transition = i
    }
}
function rc(e, t, n, r) {
    if (po) {
        var s = Vl(e, t, n, r);
        if (s === null)
            Ka(e, t, r, mo, n),
            Jd(e, r);
        else if (Rx(s, e, t, n, r))
            r.stopPropagation();
        else if (Jd(e, r),
        t & 4 && -1 < Px.indexOf(e)) {
            for (; s !== null; ) {
                var i = oi(s);
                if (i !== null && jm(i),
                i = Vl(e, t, n, r),
                i === null && Ka(e, t, r, mo, n),
                i === s)
                    break;
                s = i
            }
            s !== null && r.stopPropagation()
        } else
            Ka(e, t, r, null, n)
    }
}
var mo = null;
function Vl(e, t, n, r) {
    if (mo = null,
    e = Zu(r),
    e = Un(e),
    e !== null)
        if (t = sr(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = ym(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return mo = e,
    null
}
function Rm(e) {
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
        switch (wx()) {
        case ec:
            return 1;
        case bm:
            return 4;
        case fo:
        case bx:
            return 16;
        case km:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var mn = null
  , sc = null
  , Ki = null;
function _m() {
    if (Ki)
        return Ki;
    var e, t = sc, n = t.length, r, s = "value"in mn ? mn.value : mn.textContent, i = s.length;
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
function Ei() {
    return !0
}
function ef() {
    return !1
}
function lt(e) {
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
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Ei : ef,
        this.isPropagationStopped = ef,
        this
    }
    return ce(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = Ei)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = Ei)
        },
        persist: function() {},
        isPersistent: Ei
    }),
    t
}
var Gr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, ic = lt(Gr), ii = ce({}, Gr, {
    view: 0,
    detail: 0
}), Dx = lt(ii), Ia, Fa, as, Go = ce({}, ii, {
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
    getModifierState: oc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== as && (as && e.type === "mousemove" ? (Ia = e.screenX - as.screenX,
        Fa = e.screenY - as.screenY) : Fa = Ia = 0,
        as = e),
        Ia)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : Fa
    }
}), tf = lt(Go), Ox = ce({}, Go, {
    dataTransfer: 0
}), Mx = lt(Ox), Ix = ce({}, ii, {
    relatedTarget: 0
}), Va = lt(Ix), Fx = ce({}, Gr, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), Vx = lt(Fx), Bx = ce({}, Gr, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), zx = lt(Bx), Ux = ce({}, Gr, {
    data: 0
}), nf = lt(Ux), $x = {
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
}, Hx = {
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
}, Wx = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function Kx(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Wx[e]) ? !!t[e] : !1
}
function oc() {
    return Kx
}
var qx = ce({}, ii, {
    key: function(e) {
        if (e.key) {
            var t = $x[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = qi(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Hx[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: oc,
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
  , Gx = lt(qx)
  , Yx = ce({}, Go, {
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
  , rf = lt(Yx)
  , Xx = ce({}, ii, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: oc
})
  , Qx = lt(Xx)
  , Jx = ce({}, Gr, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , Zx = lt(Jx)
  , e1 = ce({}, Go, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , t1 = lt(e1)
  , n1 = [9, 13, 27, 32]
  , ac = en && "CompositionEvent"in window
  , ks = null;
en && "documentMode"in document && (ks = document.documentMode);
var r1 = en && "TextEvent"in window && !ks
  , Am = en && (!ac || ks && 8 < ks && 11 >= ks)
  , sf = " "
  , of = !1;
function Lm(e, t) {
    switch (e) {
    case "keyup":
        return n1.indexOf(t.keyCode) !== -1;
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
function Dm(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var hr = !1;
function s1(e, t) {
    switch (e) {
    case "compositionend":
        return Dm(t);
    case "keypress":
        return t.which !== 32 ? null : (of = !0,
        sf);
    case "textInput":
        return e = t.data,
        e === sf && of ? null : e;
    default:
        return null
    }
}
function i1(e, t) {
    if (hr)
        return e === "compositionend" || !ac && Lm(e, t) ? (e = _m(),
        Ki = sc = mn = null,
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
        return Am && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var o1 = {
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
function af(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!o1[e.type] : t === "textarea"
}
function Om(e, t, n, r) {
    fm(r),
    t = go(t, "onChange"),
    0 < t.length && (n = new ic("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var Ss = null
  , Vs = null;
function a1(e) {
    Km(e, 0)
}
function Yo(e) {
    var t = gr(e);
    if (im(t))
        return e
}
function l1(e, t) {
    if (e === "change")
        return t
}
var Mm = !1;
if (en) {
    var Ba;
    if (en) {
        var za = "oninput"in document;
        if (!za) {
            var lf = document.createElement("div");
            lf.setAttribute("oninput", "return;"),
            za = typeof lf.oninput == "function"
        }
        Ba = za
    } else
        Ba = !1;
    Mm = Ba && (!document.documentMode || 9 < document.documentMode)
}
function uf() {
    Ss && (Ss.detachEvent("onpropertychange", Im),
    Vs = Ss = null)
}
function Im(e) {
    if (e.propertyName === "value" && Yo(Vs)) {
        var t = [];
        Om(t, Vs, e, Zu(e)),
        gm(a1, t)
    }
}
function u1(e, t, n) {
    e === "focusin" ? (uf(),
    Ss = t,
    Vs = n,
    Ss.attachEvent("onpropertychange", Im)) : e === "focusout" && uf()
}
function c1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Yo(Vs)
}
function d1(e, t) {
    if (e === "click")
        return Yo(t)
}
function f1(e, t) {
    if (e === "input" || e === "change")
        return Yo(t)
}
function h1(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var At = typeof Object.is == "function" ? Object.is : h1;
function Bs(e, t) {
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
        if (!bl.call(t, s) || !At(e[s], t[s]))
            return !1
    }
    return !0
}
function cf(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function df(e, t) {
    var n = cf(e);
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
        n = cf(n)
    }
}
function Fm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Fm(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function Vm() {
    for (var e = window, t = lo(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = lo(e.document)
    }
    return t
}
function lc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function p1(e) {
    var t = Vm()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Fm(n.ownerDocument.documentElement, n)) {
        if (r !== null && lc(n)) {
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
                s = df(n, i);
                var o = df(n, r);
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
var m1 = en && "documentMode"in document && 11 >= document.documentMode
  , pr = null
  , Bl = null
  , Ns = null
  , zl = !1;
function ff(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    zl || pr == null || pr !== lo(r) || (r = pr,
    "selectionStart"in r && lc(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    Ns && Bs(Ns, r) || (Ns = r,
    r = go(Bl, "onSelect"),
    0 < r.length && (t = new ic("onSelect","select",null,t,n),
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
  , Ua = {}
  , Bm = {};
en && (Bm = document.createElement("div").style,
"AnimationEvent"in window || (delete mr.animationend.animation,
delete mr.animationiteration.animation,
delete mr.animationstart.animation),
"TransitionEvent"in window || delete mr.transitionend.transition);
function Xo(e) {
    if (Ua[e])
        return Ua[e];
    if (!mr[e])
        return e;
    var t = mr[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Bm)
            return Ua[e] = t[n];
    return e
}
var zm = Xo("animationend")
  , Um = Xo("animationiteration")
  , $m = Xo("animationstart")
  , Hm = Xo("transitionend")
  , Wm = new Map
  , hf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function _n(e, t) {
    Wm.set(e, t),
    rr(t, [e])
}
for (var $a = 0; $a < hf.length; $a++) {
    var Ha = hf[$a]
      , g1 = Ha.toLowerCase()
      , y1 = Ha[0].toUpperCase() + Ha.slice(1);
    _n(g1, "on" + y1)
}
_n(zm, "onAnimationEnd");
_n(Um, "onAnimationIteration");
_n($m, "onAnimationStart");
_n("dblclick", "onDoubleClick");
_n("focusin", "onFocus");
_n("focusout", "onBlur");
_n(Hm, "onTransitionEnd");
Dr("onMouseEnter", ["mouseout", "mouseover"]);
Dr("onMouseLeave", ["mouseout", "mouseover"]);
Dr("onPointerEnter", ["pointerout", "pointerover"]);
Dr("onPointerLeave", ["pointerout", "pointerover"]);
rr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
rr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
rr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
rr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
rr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
rr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var gs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , v1 = new Set("cancel close invalid load scroll toggle".split(" ").concat(gs));
function pf(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    gx(r, t, void 0, e),
    e.currentTarget = null
}
function Km(e, t) {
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
                    pf(s, a, u),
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
                    pf(s, a, u),
                    i = l
                }
        }
    }
    if (co)
        throw e = Ml,
        co = !1,
        Ml = null,
        e
}
function ee(e, t) {
    var n = t[Kl];
    n === void 0 && (n = t[Kl] = new Set);
    var r = e + "__bubble";
    n.has(r) || (qm(t, e, 2, !1),
    n.add(r))
}
function Wa(e, t, n) {
    var r = 0;
    t && (r |= 4),
    qm(n, e, r, t)
}
var Pi = "_reactListening" + Math.random().toString(36).slice(2);
function zs(e) {
    if (!e[Pi]) {
        e[Pi] = !0,
        em.forEach(function(n) {
            n !== "selectionchange" && (v1.has(n) || Wa(n, !1, e),
            Wa(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Pi] || (t[Pi] = !0,
        Wa("selectionchange", !1, t))
    }
}
function qm(e, t, n, r) {
    switch (Rm(t)) {
    case 1:
        var s = Ax;
        break;
    case 4:
        s = Lx;
        break;
    default:
        s = rc
    }
    n = s.bind(null, t, n, e),
    s = void 0,
    !Ol || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0),
    r ? s !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: s
    }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, {
        passive: s
    }) : e.addEventListener(t, n, !1)
}
function Ka(e, t, n, r, s) {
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
    gm(function() {
        var u = i
          , f = Zu(n)
          , d = [];
        e: {
            var h = Wm.get(e);
            if (h !== void 0) {
                var y = ic
                  , v = e;
                switch (e) {
                case "keypress":
                    if (qi(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    y = Gx;
                    break;
                case "focusin":
                    v = "focus",
                    y = Va;
                    break;
                case "focusout":
                    v = "blur",
                    y = Va;
                    break;
                case "beforeblur":
                case "afterblur":
                    y = Va;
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
                    y = tf;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    y = Mx;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    y = Qx;
                    break;
                case zm:
                case Um:
                case $m:
                    y = Vx;
                    break;
                case Hm:
                    y = Zx;
                    break;
                case "scroll":
                    y = Dx;
                    break;
                case "wheel":
                    y = t1;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    y = zx;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    y = rf
                }
                var x = (t & 4) !== 0
                  , w = !x && e === "scroll"
                  , p = x ? h !== null ? h + "Capture" : null : h;
                x = [];
                for (var m = u, g; m !== null; ) {
                    g = m;
                    var k = g.stateNode;
                    if (g.tag === 5 && k !== null && (g = k,
                    p !== null && (k = Os(m, p),
                    k != null && x.push(Us(m, k, g)))),
                    w)
                        break;
                    m = m.return
                }
                0 < x.length && (h = new y(h,v,null,n,f),
                d.push({
                    event: h,
                    listeners: x
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (h = e === "mouseover" || e === "pointerover",
                y = e === "mouseout" || e === "pointerout",
                h && n !== Ll && (v = n.relatedTarget || n.fromElement) && (Un(v) || v[tn]))
                    break e;
                if ((y || h) && (h = f.window === f ? f : (h = f.ownerDocument) ? h.defaultView || h.parentWindow : window,
                y ? (v = n.relatedTarget || n.toElement,
                y = u,
                v = v ? Un(v) : null,
                v !== null && (w = sr(v),
                v !== w || v.tag !== 5 && v.tag !== 6) && (v = null)) : (y = null,
                v = u),
                y !== v)) {
                    if (x = tf,
                    k = "onMouseLeave",
                    p = "onMouseEnter",
                    m = "mouse",
                    (e === "pointerout" || e === "pointerover") && (x = rf,
                    k = "onPointerLeave",
                    p = "onPointerEnter",
                    m = "pointer"),
                    w = y == null ? h : gr(y),
                    g = v == null ? h : gr(v),
                    h = new x(k,m + "leave",y,n,f),
                    h.target = w,
                    h.relatedTarget = g,
                    k = null,
                    Un(f) === u && (x = new x(p,m + "enter",v,n,f),
                    x.target = g,
                    x.relatedTarget = w,
                    k = x),
                    w = k,
                    y && v)
                        t: {
                            for (x = y,
                            p = v,
                            m = 0,
                            g = x; g; g = ur(g))
                                m++;
                            for (g = 0,
                            k = p; k; k = ur(k))
                                g++;
                            for (; 0 < m - g; )
                                x = ur(x),
                                m--;
                            for (; 0 < g - m; )
                                p = ur(p),
                                g--;
                            for (; m--; ) {
                                if (x === p || p !== null && x === p.alternate)
                                    break t;
                                x = ur(x),
                                p = ur(p)
                            }
                            x = null
                        }
                    else
                        x = null;
                    y !== null && mf(d, h, y, x, !1),
                    v !== null && w !== null && mf(d, w, v, x, !0)
                }
            }
            e: {
                if (h = u ? gr(u) : window,
                y = h.nodeName && h.nodeName.toLowerCase(),
                y === "select" || y === "input" && h.type === "file")
                    var j = l1;
                else if (af(h))
                    if (Mm)
                        j = f1;
                    else {
                        j = c1;
                        var E = u1
                    }
                else
                    (y = h.nodeName) && y.toLowerCase() === "input" && (h.type === "checkbox" || h.type === "radio") && (j = d1);
                if (j && (j = j(e, u))) {
                    Om(d, j, n, f);
                    break e
                }
                E && E(e, h, u),
                e === "focusout" && (E = h._wrapperState) && E.controlled && h.type === "number" && Tl(h, "number", h.value)
            }
            switch (E = u ? gr(u) : window,
            e) {
            case "focusin":
                (af(E) || E.contentEditable === "true") && (pr = E,
                Bl = u,
                Ns = null);
                break;
            case "focusout":
                Ns = Bl = pr = null;
                break;
            case "mousedown":
                zl = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                zl = !1,
                ff(d, n, f);
                break;
            case "selectionchange":
                if (m1)
                    break;
            case "keydown":
            case "keyup":
                ff(d, n, f)
            }
            var S;
            if (ac)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var C = "onCompositionStart";
                        break e;
                    case "compositionend":
                        C = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        C = "onCompositionUpdate";
                        break e
                    }
                    C = void 0
                }
            else
                hr ? Lm(e, n) && (C = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (C = "onCompositionStart");
            C && (Am && n.locale !== "ko" && (hr || C !== "onCompositionStart" ? C === "onCompositionEnd" && hr && (S = _m()) : (mn = f,
            sc = "value"in mn ? mn.value : mn.textContent,
            hr = !0)),
            E = go(u, C),
            0 < E.length && (C = new nf(C,e,null,n,f),
            d.push({
                event: C,
                listeners: E
            }),
            S ? C.data = S : (S = Dm(n),
            S !== null && (C.data = S)))),
            (S = r1 ? s1(e, n) : i1(e, n)) && (u = go(u, "onBeforeInput"),
            0 < u.length && (f = new nf("onBeforeInput","beforeinput",null,n,f),
            d.push({
                event: f,
                listeners: u
            }),
            f.data = S))
        }
        Km(d, t)
    })
}
function Us(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function go(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var s = e
          , i = s.stateNode;
        s.tag === 5 && i !== null && (s = i,
        i = Os(e, n),
        i != null && r.unshift(Us(e, i, s)),
        i = Os(e, t),
        i != null && r.push(Us(e, i, s))),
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
function mf(e, t, n, r, s) {
    for (var i = t._reactName, o = []; n !== null && n !== r; ) {
        var a = n
          , l = a.alternate
          , u = a.stateNode;
        if (l !== null && l === r)
            break;
        a.tag === 5 && u !== null && (a = u,
        s ? (l = Os(n, i),
        l != null && o.unshift(Us(n, l, a))) : s || (l = Os(n, i),
        l != null && o.push(Us(n, l, a)))),
        n = n.return
    }
    o.length !== 0 && e.push({
        event: t,
        listeners: o
    })
}
var x1 = /\r\n?/g
  , w1 = /\u0000|\uFFFD/g;
function gf(e) {
    return (typeof e == "string" ? e : "" + e).replace(x1, `
`).replace(w1, "")
}
function Ri(e, t, n) {
    if (t = gf(t),
    gf(e) !== t && n)
        throw Error(T(425))
}
function yo() {}
var Ul = null
  , $l = null;
function Hl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var Wl = typeof setTimeout == "function" ? setTimeout : void 0
  , b1 = typeof clearTimeout == "function" ? clearTimeout : void 0
  , yf = typeof Promise == "function" ? Promise : void 0
  , k1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof yf < "u" ? function(e) {
    return yf.resolve(null).then(e).catch(S1)
}
: Wl;
function S1(e) {
    setTimeout(function() {
        throw e
    })
}
function qa(e, t) {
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
                    Fs(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = s
    } while (n);
    Fs(t)
}
function bn(e) {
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
function vf(e) {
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
var Yr = Math.random().toString(36).slice(2)
  , It = "__reactFiber$" + Yr
  , $s = "__reactProps$" + Yr
  , tn = "__reactContainer$" + Yr
  , Kl = "__reactEvents$" + Yr
  , N1 = "__reactListeners$" + Yr
  , j1 = "__reactHandles$" + Yr;
function Un(e) {
    var t = e[It];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[tn] || n[It]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = vf(e); e !== null; ) {
                    if (n = e[It])
                        return n;
                    e = vf(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function oi(e) {
    return e = e[It] || e[tn],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function gr(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(T(33))
}
function Qo(e) {
    return e[$s] || null
}
var ql = []
  , yr = -1;
function An(e) {
    return {
        current: e
    }
}
function ne(e) {
    0 > yr || (e.current = ql[yr],
    ql[yr] = null,
    yr--)
}
function Z(e, t) {
    yr++,
    ql[yr] = e.current,
    e.current = t
}
var Tn = {}
  , Ve = An(Tn)
  , Ge = An(!1)
  , Qn = Tn;
function Or(e, t) {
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
function Ye(e) {
    return e = e.childContextTypes,
    e != null
}
function vo() {
    ne(Ge),
    ne(Ve)
}
function xf(e, t, n) {
    if (Ve.current !== Tn)
        throw Error(T(168));
    Z(Ve, t),
    Z(Ge, n)
}
function Gm(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var s in r)
        if (!(s in t))
            throw Error(T(108, ux(e) || "Unknown", s));
    return ce({}, n, r)
}
function xo(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Tn,
    Qn = Ve.current,
    Z(Ve, e),
    Z(Ge, Ge.current),
    !0
}
function wf(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(T(169));
    n ? (e = Gm(e, t, Qn),
    r.__reactInternalMemoizedMergedChildContext = e,
    ne(Ge),
    ne(Ve),
    Z(Ve, e)) : ne(Ge),
    Z(Ge, n)
}
var Gt = null
  , Jo = !1
  , Ga = !1;
function Ym(e) {
    Gt === null ? Gt = [e] : Gt.push(e)
}
function C1(e) {
    Jo = !0,
    Ym(e)
}
function Ln() {
    if (!Ga && Gt !== null) {
        Ga = !0;
        var e = 0
          , t = X;
        try {
            var n = Gt;
            for (X = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            Gt = null,
            Jo = !1
        } catch (s) {
            throw Gt !== null && (Gt = Gt.slice(e + 1)),
            wm(ec, Ln),
            s
        } finally {
            X = t,
            Ga = !1
        }
    }
    return null
}
var vr = []
  , xr = 0
  , wo = null
  , bo = 0
  , pt = []
  , mt = 0
  , Jn = null
  , Yt = 1
  , Xt = "";
function Fn(e, t) {
    vr[xr++] = bo,
    vr[xr++] = wo,
    wo = e,
    bo = t
}
function Xm(e, t, n) {
    pt[mt++] = Yt,
    pt[mt++] = Xt,
    pt[mt++] = Jn,
    Jn = e;
    var r = Yt;
    e = Xt;
    var s = 32 - Rt(r) - 1;
    r &= ~(1 << s),
    n += 1;
    var i = 32 - Rt(t) + s;
    if (30 < i) {
        var o = s - s % 5;
        i = (r & (1 << o) - 1).toString(32),
        r >>= o,
        s -= o,
        Yt = 1 << 32 - Rt(t) + s | n << s | r,
        Xt = i + e
    } else
        Yt = 1 << i | n << s | r,
        Xt = e
}
function uc(e) {
    e.return !== null && (Fn(e, 1),
    Xm(e, 1, 0))
}
function cc(e) {
    for (; e === wo; )
        wo = vr[--xr],
        vr[xr] = null,
        bo = vr[--xr],
        vr[xr] = null;
    for (; e === Jn; )
        Jn = pt[--mt],
        pt[mt] = null,
        Xt = pt[--mt],
        pt[mt] = null,
        Yt = pt[--mt],
        pt[mt] = null
}
var rt = null
  , nt = null
  , ie = !1
  , Pt = null;
function Qm(e, t) {
    var n = gt(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function bf(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        rt = e,
        nt = bn(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        rt = e,
        nt = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = Jn !== null ? {
            id: Yt,
            overflow: Xt
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = gt(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        rt = e,
        nt = null,
        !0) : !1;
    default:
        return !1
    }
}
function Gl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function Yl(e) {
    if (ie) {
        var t = nt;
        if (t) {
            var n = t;
            if (!bf(e, t)) {
                if (Gl(e))
                    throw Error(T(418));
                t = bn(n.nextSibling);
                var r = rt;
                t && bf(e, t) ? Qm(r, n) : (e.flags = e.flags & -4097 | 2,
                ie = !1,
                rt = e)
            }
        } else {
            if (Gl(e))
                throw Error(T(418));
            e.flags = e.flags & -4097 | 2,
            ie = !1,
            rt = e
        }
    }
}
function kf(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    rt = e
}
function _i(e) {
    if (e !== rt)
        return !1;
    if (!ie)
        return kf(e),
        ie = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !Hl(e.type, e.memoizedProps)),
    t && (t = nt)) {
        if (Gl(e))
            throw Jm(),
            Error(T(418));
        for (; t; )
            Qm(e, t),
            t = bn(t.nextSibling)
    }
    if (kf(e),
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
                            nt = bn(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            nt = null
        }
    } else
        nt = rt ? bn(e.stateNode.nextSibling) : null;
    return !0
}
function Jm() {
    for (var e = nt; e; )
        e = bn(e.nextSibling)
}
function Mr() {
    nt = rt = null,
    ie = !1
}
function dc(e) {
    Pt === null ? Pt = [e] : Pt.push(e)
}
var E1 = on.ReactCurrentBatchConfig;
function ls(e, t, n) {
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
function Sf(e) {
    var t = e._init;
    return t(e._payload)
}
function Zm(e) {
    function t(p, m) {
        if (e) {
            var g = p.deletions;
            g === null ? (p.deletions = [m],
            p.flags |= 16) : g.push(m)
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
        return p = jn(p, m),
        p.index = 0,
        p.sibling = null,
        p
    }
    function i(p, m, g) {
        return p.index = g,
        e ? (g = p.alternate,
        g !== null ? (g = g.index,
        g < m ? (p.flags |= 2,
        m) : g) : (p.flags |= 2,
        m)) : (p.flags |= 1048576,
        m)
    }
    function o(p) {
        return e && p.alternate === null && (p.flags |= 2),
        p
    }
    function a(p, m, g, k) {
        return m === null || m.tag !== 6 ? (m = tl(g, p.mode, k),
        m.return = p,
        m) : (m = s(m, g),
        m.return = p,
        m)
    }
    function l(p, m, g, k) {
        var j = g.type;
        return j === fr ? f(p, m, g.props.children, k, g.key) : m !== null && (m.elementType === j || typeof j == "object" && j !== null && j.$$typeof === dn && Sf(j) === m.type) ? (k = s(m, g.props),
        k.ref = ls(p, m, g),
        k.return = p,
        k) : (k = eo(g.type, g.key, g.props, null, p.mode, k),
        k.ref = ls(p, m, g),
        k.return = p,
        k)
    }
    function u(p, m, g, k) {
        return m === null || m.tag !== 4 || m.stateNode.containerInfo !== g.containerInfo || m.stateNode.implementation !== g.implementation ? (m = nl(g, p.mode, k),
        m.return = p,
        m) : (m = s(m, g.children || []),
        m.return = p,
        m)
    }
    function f(p, m, g, k, j) {
        return m === null || m.tag !== 7 ? (m = Gn(g, p.mode, k, j),
        m.return = p,
        m) : (m = s(m, g),
        m.return = p,
        m)
    }
    function d(p, m, g) {
        if (typeof m == "string" && m !== "" || typeof m == "number")
            return m = tl("" + m, p.mode, g),
            m.return = p,
            m;
        if (typeof m == "object" && m !== null) {
            switch (m.$$typeof) {
            case bi:
                return g = eo(m.type, m.key, m.props, null, p.mode, g),
                g.ref = ls(p, null, m),
                g.return = p,
                g;
            case dr:
                return m = nl(m, p.mode, g),
                m.return = p,
                m;
            case dn:
                var k = m._init;
                return d(p, k(m._payload), g)
            }
            if (ps(m) || rs(m))
                return m = Gn(m, p.mode, g, null),
                m.return = p,
                m;
            Ai(p, m)
        }
        return null
    }
    function h(p, m, g, k) {
        var j = m !== null ? m.key : null;
        if (typeof g == "string" && g !== "" || typeof g == "number")
            return j !== null ? null : a(p, m, "" + g, k);
        if (typeof g == "object" && g !== null) {
            switch (g.$$typeof) {
            case bi:
                return g.key === j ? l(p, m, g, k) : null;
            case dr:
                return g.key === j ? u(p, m, g, k) : null;
            case dn:
                return j = g._init,
                h(p, m, j(g._payload), k)
            }
            if (ps(g) || rs(g))
                return j !== null ? null : f(p, m, g, k, null);
            Ai(p, g)
        }
        return null
    }
    function y(p, m, g, k, j) {
        if (typeof k == "string" && k !== "" || typeof k == "number")
            return p = p.get(g) || null,
            a(m, p, "" + k, j);
        if (typeof k == "object" && k !== null) {
            switch (k.$$typeof) {
            case bi:
                return p = p.get(k.key === null ? g : k.key) || null,
                l(m, p, k, j);
            case dr:
                return p = p.get(k.key === null ? g : k.key) || null,
                u(m, p, k, j);
            case dn:
                var E = k._init;
                return y(p, m, g, E(k._payload), j)
            }
            if (ps(k) || rs(k))
                return p = p.get(g) || null,
                f(m, p, k, j, null);
            Ai(m, k)
        }
        return null
    }
    function v(p, m, g, k) {
        for (var j = null, E = null, S = m, C = m = 0, D = null; S !== null && C < g.length; C++) {
            S.index > C ? (D = S,
            S = null) : D = S.sibling;
            var A = h(p, S, g[C], k);
            if (A === null) {
                S === null && (S = D);
                break
            }
            e && S && A.alternate === null && t(p, S),
            m = i(A, m, C),
            E === null ? j = A : E.sibling = A,
            E = A,
            S = D
        }
        if (C === g.length)
            return n(p, S),
            ie && Fn(p, C),
            j;
        if (S === null) {
            for (; C < g.length; C++)
                S = d(p, g[C], k),
                S !== null && (m = i(S, m, C),
                E === null ? j = S : E.sibling = S,
                E = S);
            return ie && Fn(p, C),
            j
        }
        for (S = r(p, S); C < g.length; C++)
            D = y(S, p, C, g[C], k),
            D !== null && (e && D.alternate !== null && S.delete(D.key === null ? C : D.key),
            m = i(D, m, C),
            E === null ? j = D : E.sibling = D,
            E = D);
        return e && S.forEach(function(Y) {
            return t(p, Y)
        }),
        ie && Fn(p, C),
        j
    }
    function x(p, m, g, k) {
        var j = rs(g);
        if (typeof j != "function")
            throw Error(T(150));
        if (g = j.call(g),
        g == null)
            throw Error(T(151));
        for (var E = j = null, S = m, C = m = 0, D = null, A = g.next(); S !== null && !A.done; C++,
        A = g.next()) {
            S.index > C ? (D = S,
            S = null) : D = S.sibling;
            var Y = h(p, S, A.value, k);
            if (Y === null) {
                S === null && (S = D);
                break
            }
            e && S && Y.alternate === null && t(p, S),
            m = i(Y, m, C),
            E === null ? j = Y : E.sibling = Y,
            E = Y,
            S = D
        }
        if (A.done)
            return n(p, S),
            ie && Fn(p, C),
            j;
        if (S === null) {
            for (; !A.done; C++,
            A = g.next())
                A = d(p, A.value, k),
                A !== null && (m = i(A, m, C),
                E === null ? j = A : E.sibling = A,
                E = A);
            return ie && Fn(p, C),
            j
        }
        for (S = r(p, S); !A.done; C++,
        A = g.next())
            A = y(S, p, C, A.value, k),
            A !== null && (e && A.alternate !== null && S.delete(A.key === null ? C : A.key),
            m = i(A, m, C),
            E === null ? j = A : E.sibling = A,
            E = A);
        return e && S.forEach(function(we) {
            return t(p, we)
        }),
        ie && Fn(p, C),
        j
    }
    function w(p, m, g, k) {
        if (typeof g == "object" && g !== null && g.type === fr && g.key === null && (g = g.props.children),
        typeof g == "object" && g !== null) {
            switch (g.$$typeof) {
            case bi:
                e: {
                    for (var j = g.key, E = m; E !== null; ) {
                        if (E.key === j) {
                            if (j = g.type,
                            j === fr) {
                                if (E.tag === 7) {
                                    n(p, E.sibling),
                                    m = s(E, g.props.children),
                                    m.return = p,
                                    p = m;
                                    break e
                                }
                            } else if (E.elementType === j || typeof j == "object" && j !== null && j.$$typeof === dn && Sf(j) === E.type) {
                                n(p, E.sibling),
                                m = s(E, g.props),
                                m.ref = ls(p, E, g),
                                m.return = p,
                                p = m;
                                break e
                            }
                            n(p, E);
                            break
                        } else
                            t(p, E);
                        E = E.sibling
                    }
                    g.type === fr ? (m = Gn(g.props.children, p.mode, k, g.key),
                    m.return = p,
                    p = m) : (k = eo(g.type, g.key, g.props, null, p.mode, k),
                    k.ref = ls(p, m, g),
                    k.return = p,
                    p = k)
                }
                return o(p);
            case dr:
                e: {
                    for (E = g.key; m !== null; ) {
                        if (m.key === E)
                            if (m.tag === 4 && m.stateNode.containerInfo === g.containerInfo && m.stateNode.implementation === g.implementation) {
                                n(p, m.sibling),
                                m = s(m, g.children || []),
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
                    m = nl(g, p.mode, k),
                    m.return = p,
                    p = m
                }
                return o(p);
            case dn:
                return E = g._init,
                w(p, m, E(g._payload), k)
            }
            if (ps(g))
                return v(p, m, g, k);
            if (rs(g))
                return x(p, m, g, k);
            Ai(p, g)
        }
        return typeof g == "string" && g !== "" || typeof g == "number" ? (g = "" + g,
        m !== null && m.tag === 6 ? (n(p, m.sibling),
        m = s(m, g),
        m.return = p,
        p = m) : (n(p, m),
        m = tl(g, p.mode, k),
        m.return = p,
        p = m),
        o(p)) : n(p, m)
    }
    return w
}
var Ir = Zm(!0)
  , e0 = Zm(!1)
  , ko = An(null)
  , So = null
  , wr = null
  , fc = null;
function hc() {
    fc = wr = So = null
}
function pc(e) {
    var t = ko.current;
    ne(ko),
    e._currentValue = t
}
function Xl(e, t, n) {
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
    So = e,
    fc = wr = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (qe = !0),
    e.firstContext = null)
}
function xt(e) {
    var t = e._currentValue;
    if (fc !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        wr === null) {
            if (So === null)
                throw Error(T(308));
            wr = e,
            So.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            wr = wr.next = e;
    return t
}
var $n = null;
function mc(e) {
    $n === null ? $n = [e] : $n.push(e)
}
function t0(e, t, n, r) {
    var s = t.interleaved;
    return s === null ? (n.next = n,
    mc(t)) : (n.next = s.next,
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
function gc(e) {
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
function n0(e, t) {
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
function kn(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    G & 2) {
        var s = r.pending;
        return s === null ? t.next = t : (t.next = s.next,
        s.next = t),
        r.pending = t,
        nn(e, n)
    }
    return s = r.interleaved,
    s === null ? (t.next = t,
    mc(r)) : (t.next = s.next,
    s.next = t),
    r.interleaved = t,
    nn(e, n)
}
function Gi(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        tc(e, n)
    }
}
function Nf(e, t) {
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
function No(e, t, n, r) {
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
                    var v = e
                      , x = a;
                    switch (h = t,
                    y = n,
                    x.tag) {
                    case 1:
                        if (v = x.payload,
                        typeof v == "function") {
                            d = v.call(y, d, h);
                            break e
                        }
                        d = v;
                        break e;
                    case 3:
                        v.flags = v.flags & -65537 | 128;
                    case 0:
                        if (v = x.payload,
                        h = typeof v == "function" ? v.call(y, d, h) : v,
                        h == null)
                            break e;
                        d = ce({}, d, h);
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
function jf(e, t, n) {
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
var ai = {}
  , Vt = An(ai)
  , Hs = An(ai)
  , Ws = An(ai);
function Hn(e) {
    if (e === ai)
        throw Error(T(174));
    return e
}
function yc(e, t) {
    switch (Z(Ws, t),
    Z(Hs, e),
    Z(Vt, ai),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Rl(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = Rl(t, e)
    }
    ne(Vt),
    Z(Vt, t)
}
function Fr() {
    ne(Vt),
    ne(Hs),
    ne(Ws)
}
function r0(e) {
    Hn(Ws.current);
    var t = Hn(Vt.current)
      , n = Rl(t, e.type);
    t !== n && (Z(Hs, e),
    Z(Vt, n))
}
function vc(e) {
    Hs.current === e && (ne(Vt),
    ne(Hs))
}
var oe = An(0);
function jo(e) {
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
var Ya = [];
function xc() {
    for (var e = 0; e < Ya.length; e++)
        Ya[e]._workInProgressVersionPrimary = null;
    Ya.length = 0
}
var Yi = on.ReactCurrentDispatcher
  , Xa = on.ReactCurrentBatchConfig
  , Zn = 0
  , le = null
  , be = null
  , Ne = null
  , Co = !1
  , js = !1
  , Ks = 0
  , T1 = 0;
function Ae() {
    throw Error(T(321))
}
function wc(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!At(e[n], t[n]))
            return !1;
    return !0
}
function bc(e, t, n, r, s, i) {
    if (Zn = i,
    le = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    Yi.current = e === null || e.memoizedState === null ? A1 : L1,
    e = n(r, s),
    js) {
        i = 0;
        do {
            if (js = !1,
            Ks = 0,
            25 <= i)
                throw Error(T(301));
            i += 1,
            Ne = be = null,
            t.updateQueue = null,
            Yi.current = D1,
            e = n(r, s)
        } while (js)
    }
    if (Yi.current = Eo,
    t = be !== null && be.next !== null,
    Zn = 0,
    Ne = be = le = null,
    Co = !1,
    t)
        throw Error(T(300));
    return e
}
function kc() {
    var e = Ks !== 0;
    return Ks = 0,
    e
}
function Mt() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return Ne === null ? le.memoizedState = Ne = e : Ne = Ne.next = e,
    Ne
}
function wt() {
    if (be === null) {
        var e = le.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = be.next;
    var t = Ne === null ? le.memoizedState : Ne.next;
    if (t !== null)
        Ne = t,
        be = e;
    else {
        if (e === null)
            throw Error(T(310));
        be = e,
        e = {
            memoizedState: be.memoizedState,
            baseState: be.baseState,
            baseQueue: be.baseQueue,
            queue: be.queue,
            next: null
        },
        Ne === null ? le.memoizedState = Ne = e : Ne = Ne.next = e
    }
    return Ne
}
function qs(e, t) {
    return typeof t == "function" ? t(e) : t
}
function Qa(e) {
    var t = wt()
      , n = t.queue;
    if (n === null)
        throw Error(T(311));
    n.lastRenderedReducer = e;
    var r = be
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
        At(r, t.memoizedState) || (qe = !0),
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
function Ja(e) {
    var t = wt()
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
        At(i, t.memoizedState) || (qe = !0),
        t.memoizedState = i,
        t.baseQueue === null && (t.baseState = i),
        n.lastRenderedState = i
    }
    return [i, r]
}
function s0() {}
function i0(e, t) {
    var n = le
      , r = wt()
      , s = t()
      , i = !At(r.memoizedState, s);
    if (i && (r.memoizedState = s,
    qe = !0),
    r = r.queue,
    Sc(l0.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || Ne !== null && Ne.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        Gs(9, a0.bind(null, n, r, s, t), void 0, null),
        je === null)
            throw Error(T(349));
        Zn & 30 || o0(n, t, s)
    }
    return s
}
function o0(e, t, n) {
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
function a0(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    u0(t) && c0(e)
}
function l0(e, t, n) {
    return n(function() {
        u0(t) && c0(e)
    })
}
function u0(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !At(e, n)
    } catch {
        return !0
    }
}
function c0(e) {
    var t = nn(e, 1);
    t !== null && _t(t, e, 1, -1)
}
function Cf(e) {
    var t = Mt();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: qs,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = _1.bind(null, le, e),
    [t.memoizedState, e]
}
function Gs(e, t, n, r) {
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
function d0() {
    return wt().memoizedState
}
function Xi(e, t, n, r) {
    var s = Mt();
    le.flags |= e,
    s.memoizedState = Gs(1 | t, n, void 0, r === void 0 ? null : r)
}
function Zo(e, t, n, r) {
    var s = wt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (be !== null) {
        var o = be.memoizedState;
        if (i = o.destroy,
        r !== null && wc(r, o.deps)) {
            s.memoizedState = Gs(t, n, i, r);
            return
        }
    }
    le.flags |= e,
    s.memoizedState = Gs(1 | t, n, i, r)
}
function Ef(e, t) {
    return Xi(8390656, 8, e, t)
}
function Sc(e, t) {
    return Zo(2048, 8, e, t)
}
function f0(e, t) {
    return Zo(4, 2, e, t)
}
function h0(e, t) {
    return Zo(4, 4, e, t)
}
function p0(e, t) {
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
function m0(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    Zo(4, 4, p0.bind(null, t, e), n)
}
function Nc() {}
function g0(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && wc(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function y0(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && wc(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function v0(e, t, n) {
    return Zn & 21 ? (At(n, t) || (n = Sm(),
    le.lanes |= n,
    er |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    qe = !0),
    e.memoizedState = n)
}
function P1(e, t) {
    var n = X;
    X = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = Xa.transition;
    Xa.transition = {};
    try {
        e(!1),
        t()
    } finally {
        X = n,
        Xa.transition = r
    }
}
function x0() {
    return wt().memoizedState
}
function R1(e, t, n) {
    var r = Nn(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    w0(e))
        b0(t, n);
    else if (n = t0(e, t, n, r),
    n !== null) {
        var s = ze();
        _t(n, e, r, s),
        k0(n, t, r)
    }
}
function _1(e, t, n) {
    var r = Nn(e)
      , s = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (w0(e))
        b0(t, s);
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
                    mc(t)) : (s.next = l.next,
                    l.next = s),
                    t.interleaved = s;
                    return
                }
            } catch {} finally {}
        n = t0(e, t, s, r),
        n !== null && (s = ze(),
        _t(n, e, r, s),
        k0(n, t, r))
    }
}
function w0(e) {
    var t = e.alternate;
    return e === le || t !== null && t === le
}
function b0(e, t) {
    js = Co = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function k0(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        tc(e, n)
    }
}
var Eo = {
    readContext: xt,
    useCallback: Ae,
    useContext: Ae,
    useEffect: Ae,
    useImperativeHandle: Ae,
    useInsertionEffect: Ae,
    useLayoutEffect: Ae,
    useMemo: Ae,
    useReducer: Ae,
    useRef: Ae,
    useState: Ae,
    useDebugValue: Ae,
    useDeferredValue: Ae,
    useTransition: Ae,
    useMutableSource: Ae,
    useSyncExternalStore: Ae,
    useId: Ae,
    unstable_isNewReconciler: !1
}
  , A1 = {
    readContext: xt,
    useCallback: function(e, t) {
        return Mt().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: xt,
    useEffect: Ef,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        Xi(4194308, 4, p0.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return Xi(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return Xi(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = Mt();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = Mt();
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
        e = e.dispatch = R1.bind(null, le, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = Mt();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: Cf,
    useDebugValue: Nc,
    useDeferredValue: function(e) {
        return Mt().memoizedState = e
    },
    useTransition: function() {
        var e = Cf(!1)
          , t = e[0];
        return e = P1.bind(null, e[1]),
        Mt().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = le
          , s = Mt();
        if (ie) {
            if (n === void 0)
                throw Error(T(407));
            n = n()
        } else {
            if (n = t(),
            je === null)
                throw Error(T(349));
            Zn & 30 || o0(r, t, n)
        }
        s.memoizedState = n;
        var i = {
            value: n,
            getSnapshot: t
        };
        return s.queue = i,
        Ef(l0.bind(null, r, i, e), [e]),
        r.flags |= 2048,
        Gs(9, a0.bind(null, r, i, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = Mt()
          , t = je.identifierPrefix;
        if (ie) {
            var n = Xt
              , r = Yt;
            n = (r & ~(1 << 32 - Rt(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = Ks++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = T1++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , L1 = {
    readContext: xt,
    useCallback: g0,
    useContext: xt,
    useEffect: Sc,
    useImperativeHandle: m0,
    useInsertionEffect: f0,
    useLayoutEffect: h0,
    useMemo: y0,
    useReducer: Qa,
    useRef: d0,
    useState: function() {
        return Qa(qs)
    },
    useDebugValue: Nc,
    useDeferredValue: function(e) {
        var t = wt();
        return v0(t, be.memoizedState, e)
    },
    useTransition: function() {
        var e = Qa(qs)[0]
          , t = wt().memoizedState;
        return [e, t]
    },
    useMutableSource: s0,
    useSyncExternalStore: i0,
    useId: x0,
    unstable_isNewReconciler: !1
}
  , D1 = {
    readContext: xt,
    useCallback: g0,
    useContext: xt,
    useEffect: Sc,
    useImperativeHandle: m0,
    useInsertionEffect: f0,
    useLayoutEffect: h0,
    useMemo: y0,
    useReducer: Ja,
    useRef: d0,
    useState: function() {
        return Ja(qs)
    },
    useDebugValue: Nc,
    useDeferredValue: function(e) {
        var t = wt();
        return be === null ? t.memoizedState = e : v0(t, be.memoizedState, e)
    },
    useTransition: function() {
        var e = Ja(qs)[0]
          , t = wt().memoizedState;
        return [e, t]
    },
    useMutableSource: s0,
    useSyncExternalStore: i0,
    useId: x0,
    unstable_isNewReconciler: !1
};
function Et(e, t) {
    if (e && e.defaultProps) {
        t = ce({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function Ql(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : ce({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var ea = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? sr(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = ze()
          , s = Nn(e)
          , i = Qt(r, s);
        i.payload = t,
        n != null && (i.callback = n),
        t = kn(e, i, s),
        t !== null && (_t(t, e, s, r),
        Gi(t, e, s))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = ze()
          , s = Nn(e)
          , i = Qt(r, s);
        i.tag = 1,
        i.payload = t,
        n != null && (i.callback = n),
        t = kn(e, i, s),
        t !== null && (_t(t, e, s, r),
        Gi(t, e, s))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = ze()
          , r = Nn(e)
          , s = Qt(n, r);
        s.tag = 2,
        t != null && (s.callback = t),
        t = kn(e, s, r),
        t !== null && (_t(t, e, r, n),
        Gi(t, e, r))
    }
};
function Tf(e, t, n, r, s, i, o) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !Bs(n, r) || !Bs(s, i) : !0
}
function S0(e, t, n) {
    var r = !1
      , s = Tn
      , i = t.contextType;
    return typeof i == "object" && i !== null ? i = xt(i) : (s = Ye(t) ? Qn : Ve.current,
    r = t.contextTypes,
    i = (r = r != null) ? Or(e, s) : Tn),
    t = new t(n,i),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = ea,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = s,
    e.__reactInternalMemoizedMaskedChildContext = i),
    t
}
function Pf(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && ea.enqueueReplaceState(t, t.state, null)
}
function Jl(e, t, n, r) {
    var s = e.stateNode;
    s.props = n,
    s.state = e.memoizedState,
    s.refs = {},
    gc(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? s.context = xt(i) : (i = Ye(t) ? Qn : Ve.current,
    s.context = Or(e, i)),
    s.state = e.memoizedState,
    i = t.getDerivedStateFromProps,
    typeof i == "function" && (Ql(e, t, i, n),
    s.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state,
    typeof s.componentWillMount == "function" && s.componentWillMount(),
    typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(),
    t !== s.state && ea.enqueueReplaceState(s, s.state, null),
    No(e, n, s, r),
    s.state = e.memoizedState),
    typeof s.componentDidMount == "function" && (e.flags |= 4194308)
}
function Vr(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += lx(r),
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
function Za(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function Zl(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var O1 = typeof WeakMap == "function" ? WeakMap : Map;
function N0(e, t, n) {
    n = Qt(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        Po || (Po = !0,
        uu = r),
        Zl(e, t)
    }
    ,
    n
}
function j0(e, t, n) {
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
            Zl(e, t)
        }
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
        Zl(e, t),
        typeof r != "function" && (Sn === null ? Sn = new Set([this]) : Sn.add(this));
        var o = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: o !== null ? o : ""
        })
    }
    ),
    n
}
function Rf(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new O1;
        var s = new Set;
        r.set(t, s)
    } else
        s = r.get(t),
        s === void 0 && (s = new Set,
        r.set(t, s));
    s.has(n) || (s.add(n),
    e = Y1.bind(null, e, t, n),
    t.then(e, e))
}
function _f(e) {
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
function Af(e, t, n, r, s) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = s,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Qt(-1, 1),
    t.tag = 2,
    kn(n, t, 1))),
    n.lanes |= 1),
    e)
}
var M1 = on.ReactCurrentOwner
  , qe = !1;
function Be(e, t, n, r) {
    t.child = e === null ? e0(t, null, n, r) : Ir(t, e.child, n, r)
}
function Lf(e, t, n, r, s) {
    n = n.render;
    var i = t.ref;
    return Ar(t, s),
    r = bc(e, t, n, r, i, s),
    n = kc(),
    e !== null && !qe ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~s,
    rn(e, t, s)) : (ie && n && uc(t),
    t.flags |= 1,
    Be(e, t, r, s),
    t.child)
}
function Df(e, t, n, r, s) {
    if (e === null) {
        var i = n.type;
        return typeof i == "function" && !Ac(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = i,
        C0(e, t, i, r, s)) : (e = eo(n.type, null, r, t, t.mode, s),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (i = e.child,
    !(e.lanes & s)) {
        var o = i.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : Bs,
        n(o, r) && e.ref === t.ref)
            return rn(e, t, s)
    }
    return t.flags |= 1,
    e = jn(i, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function C0(e, t, n, r, s) {
    if (e !== null) {
        var i = e.memoizedProps;
        if (Bs(i, r) && e.ref === t.ref)
            if (qe = !1,
            t.pendingProps = r = i,
            (e.lanes & s) !== 0)
                e.flags & 131072 && (qe = !0);
            else
                return t.lanes = e.lanes,
                rn(e, t, s)
    }
    return eu(e, t, n, r, s)
}
function E0(e, t, n) {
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
            Z(kr, tt),
            tt |= n;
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
                Z(kr, tt),
                tt |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = i !== null ? i.baseLanes : n,
            Z(kr, tt),
            tt |= r
        }
    else
        i !== null ? (r = i.baseLanes | n,
        t.memoizedState = null) : r = n,
        Z(kr, tt),
        tt |= r;
    return Be(e, t, s, n),
    t.child
}
function T0(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function eu(e, t, n, r, s) {
    var i = Ye(n) ? Qn : Ve.current;
    return i = Or(t, i),
    Ar(t, s),
    n = bc(e, t, n, r, i, s),
    r = kc(),
    e !== null && !qe ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~s,
    rn(e, t, s)) : (ie && r && uc(t),
    t.flags |= 1,
    Be(e, t, n, s),
    t.child)
}
function Of(e, t, n, r, s) {
    if (Ye(n)) {
        var i = !0;
        xo(t)
    } else
        i = !1;
    if (Ar(t, s),
    t.stateNode === null)
        Qi(e, t),
        S0(t, n, r),
        Jl(t, n, r, s),
        r = !0;
    else if (e === null) {
        var o = t.stateNode
          , a = t.memoizedProps;
        o.props = a;
        var l = o.context
          , u = n.contextType;
        typeof u == "object" && u !== null ? u = xt(u) : (u = Ye(n) ? Qn : Ve.current,
        u = Or(t, u));
        var f = n.getDerivedStateFromProps
          , d = typeof f == "function" || typeof o.getSnapshotBeforeUpdate == "function";
        d || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== r || l !== u) && Pf(t, o, r, u),
        fn = !1;
        var h = t.memoizedState;
        o.state = h,
        No(t, r, o, s),
        l = t.memoizedState,
        a !== r || h !== l || Ge.current || fn ? (typeof f == "function" && (Ql(t, n, f, r),
        l = t.memoizedState),
        (a = fn || Tf(t, n, a, r, h, l, u)) ? (d || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(),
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
        n0(e, t),
        a = t.memoizedProps,
        u = t.type === t.elementType ? a : Et(t.type, a),
        o.props = u,
        d = t.pendingProps,
        h = o.context,
        l = n.contextType,
        typeof l == "object" && l !== null ? l = xt(l) : (l = Ye(n) ? Qn : Ve.current,
        l = Or(t, l));
        var y = n.getDerivedStateFromProps;
        (f = typeof y == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (a !== d || h !== l) && Pf(t, o, r, l),
        fn = !1,
        h = t.memoizedState,
        o.state = h,
        No(t, r, o, s);
        var v = t.memoizedState;
        a !== d || h !== v || Ge.current || fn ? (typeof y == "function" && (Ql(t, n, y, r),
        v = t.memoizedState),
        (u = fn || Tf(t, n, u, r, h, v, l) || !1) ? (f || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, v, l),
        typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, v, l)),
        typeof o.componentDidUpdate == "function" && (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = v),
        o.props = r,
        o.state = v,
        o.context = l,
        r = u) : (typeof o.componentDidUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return tu(e, t, n, r, i, s)
}
function tu(e, t, n, r, s, i) {
    T0(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o)
        return s && wf(t, n, !1),
        rn(e, t, i);
    r = t.stateNode,
    M1.current = t;
    var a = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && o ? (t.child = Ir(t, e.child, null, i),
    t.child = Ir(t, null, a, i)) : Be(e, t, a, i),
    t.memoizedState = r.state,
    s && wf(t, n, !0),
    t.child
}
function P0(e) {
    var t = e.stateNode;
    t.pendingContext ? xf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && xf(e, t.context, !1),
    yc(e, t.containerInfo)
}
function Mf(e, t, n, r, s) {
    return Mr(),
    dc(s),
    t.flags |= 256,
    Be(e, t, n, r),
    t.child
}
var nu = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function ru(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function R0(e, t, n) {
    var r = t.pendingProps, s = oe.current, i = !1, o = (t.flags & 128) !== 0, a;
    if ((a = o) || (a = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0),
    a ? (i = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1),
    Z(oe, s & 1),
    e === null)
        return Yl(t),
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
        i.pendingProps = o) : i = ra(o, r, 0, null),
        e = Gn(e, r, n, null),
        i.return = t,
        e.return = t,
        i.sibling = e,
        t.child = i,
        t.child.memoizedState = ru(n),
        t.memoizedState = nu,
        e) : jc(t, o));
    if (s = e.memoizedState,
    s !== null && (a = s.dehydrated,
    a !== null))
        return I1(e, t, o, r, a, s, n);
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
        t.deletions = null) : (r = jn(s, l),
        r.subtreeFlags = s.subtreeFlags & 14680064),
        a !== null ? i = jn(a, i) : (i = Gn(i, o, n, null),
        i.flags |= 2),
        i.return = t,
        r.return = t,
        r.sibling = i,
        t.child = r,
        r = i,
        i = t.child,
        o = e.child.memoizedState,
        o = o === null ? ru(n) : {
            baseLanes: o.baseLanes | n,
            cachePool: null,
            transitions: o.transitions
        },
        i.memoizedState = o,
        i.childLanes = e.childLanes & ~n,
        t.memoizedState = nu,
        r
    }
    return i = e.child,
    e = i.sibling,
    r = jn(i, {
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
function jc(e, t) {
    return t = ra({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function Li(e, t, n, r) {
    return r !== null && dc(r),
    Ir(t, e.child, null, n),
    e = jc(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function I1(e, t, n, r, s, i, o) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = Za(Error(T(422))),
        Li(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (i = r.fallback,
        s = t.mode,
        r = ra({
            mode: "visible",
            children: r.children
        }, s, 0, null),
        i = Gn(i, s, o, null),
        i.flags |= 2,
        r.return = t,
        i.return = t,
        r.sibling = i,
        t.child = r,
        t.mode & 1 && Ir(t, e.child, null, o),
        t.child.memoizedState = ru(o),
        t.memoizedState = nu,
        i);
    if (!(t.mode & 1))
        return Li(e, t, o, null);
    if (s.data === "$!") {
        if (r = s.nextSibling && s.nextSibling.dataset,
        r)
            var a = r.dgst;
        return r = a,
        i = Error(T(419)),
        r = Za(i, r, void 0),
        Li(e, t, o, r)
    }
    if (a = (o & e.childLanes) !== 0,
    qe || a) {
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
            _t(r, e, s, -1))
        }
        return _c(),
        r = Za(Error(T(421))),
        Li(e, t, o, r)
    }
    return s.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = X1.bind(null, e),
    s._reactRetry = t,
    null) : (e = i.treeContext,
    nt = bn(s.nextSibling),
    rt = t,
    ie = !0,
    Pt = null,
    e !== null && (pt[mt++] = Yt,
    pt[mt++] = Xt,
    pt[mt++] = Jn,
    Yt = e.id,
    Xt = e.overflow,
    Jn = t),
    t = jc(t, r.children),
    t.flags |= 4096,
    t)
}
function If(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    Xl(e.return, t, n)
}
function el(e, t, n, r, s) {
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
function _0(e, t, n) {
    var r = t.pendingProps
      , s = r.revealOrder
      , i = r.tail;
    if (Be(e, t, r.children, n),
    r = oe.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && If(e, n, t);
                else if (e.tag === 19)
                    If(e, n, t);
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
                e !== null && jo(e) === null && (s = n),
                n = n.sibling;
            n = s,
            n === null ? (s = t.child,
            t.child = null) : (s = n.sibling,
            n.sibling = null),
            el(t, !1, s, n, i);
            break;
        case "backwards":
            for (n = null,
            s = t.child,
            t.child = null; s !== null; ) {
                if (e = s.alternate,
                e !== null && jo(e) === null) {
                    t.child = s;
                    break
                }
                e = s.sibling,
                s.sibling = n,
                n = s,
                s = e
            }
            el(t, !0, n, null, i);
            break;
        case "together":
            el(t, !1, null, null, void 0);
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
        n = jn(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = jn(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function F1(e, t, n) {
    switch (t.tag) {
    case 3:
        P0(t),
        Mr();
        break;
    case 5:
        r0(t);
        break;
    case 1:
        Ye(t.type) && xo(t);
        break;
    case 4:
        yc(t, t.stateNode.containerInfo);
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
            null) : n & t.child.childLanes ? R0(e, t, n) : (Z(oe, oe.current & 1),
            e = rn(e, t, n),
            e !== null ? e.sibling : null);
        Z(oe, oe.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return _0(e, t, n);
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
        E0(e, t, n)
    }
    return rn(e, t, n)
}
var A0, su, L0, D0;
A0 = function(e, t) {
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
su = function() {}
;
L0 = function(e, t, n, r) {
    var s = e.memoizedProps;
    if (s !== r) {
        e = t.stateNode,
        Hn(Vt.current);
        var i = null;
        switch (n) {
        case "input":
            s = Cl(e, s),
            r = Cl(e, r),
            i = [];
            break;
        case "select":
            s = ce({}, s, {
                value: void 0
            }),
            r = ce({}, r, {
                value: void 0
            }),
            i = [];
            break;
        case "textarea":
            s = Pl(e, s),
            r = Pl(e, r),
            i = [];
            break;
        default:
            typeof s.onClick != "function" && typeof r.onClick == "function" && (e.onclick = yo)
        }
        _l(n, r);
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
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (Ls.hasOwnProperty(u) ? i || (i = []) : (i = i || []).push(u, null));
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
                    l != null && a !== l && (i = i || []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (i = i || []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (Ls.hasOwnProperty(u) ? (l != null && u === "onScroll" && ee("scroll", e),
                    i || a === l || (i = [])) : (i = i || []).push(u, l))
        }
        n && (i = i || []).push("style", n);
        var u = i;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
D0 = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function us(e, t) {
    if (!ie)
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
function V1(e, t, n) {
    var r = t.pendingProps;
    switch (cc(t),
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
        return Ye(t.type) && vo(),
        Le(t),
        null;
    case 3:
        return r = t.stateNode,
        Fr(),
        ne(Ge),
        ne(Ve),
        xc(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (_i(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        Pt !== null && (fu(Pt),
        Pt = null))),
        su(e, t),
        Le(t),
        null;
    case 5:
        vc(t);
        var s = Hn(Ws.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            L0(e, t, n, r, s),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(T(166));
                return Le(t),
                null
            }
            if (e = Hn(Vt.current),
            _i(t)) {
                r = t.stateNode,
                n = t.type;
                var i = t.memoizedProps;
                switch (r[It] = t,
                r[$s] = i,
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
                    for (s = 0; s < gs.length; s++)
                        ee(gs[s], r);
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
                    Wd(r, i),
                    ee("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!i.multiple
                    },
                    ee("invalid", r);
                    break;
                case "textarea":
                    qd(r, i),
                    ee("invalid", r)
                }
                _l(n, i),
                s = null;
                for (var o in i)
                    if (i.hasOwnProperty(o)) {
                        var a = i[o];
                        o === "children" ? typeof a == "string" ? r.textContent !== a && (i.suppressHydrationWarning !== !0 && Ri(r.textContent, a, e),
                        s = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (i.suppressHydrationWarning !== !0 && Ri(r.textContent, a, e),
                        s = ["children", "" + a]) : Ls.hasOwnProperty(o) && a != null && o === "onScroll" && ee("scroll", r)
                    }
                switch (n) {
                case "input":
                    ki(r),
                    Kd(r, i, !0);
                    break;
                case "textarea":
                    ki(r),
                    Gd(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof i.onClick == "function" && (r.onclick = yo)
                }
                r = s,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                o = s.nodeType === 9 ? s : s.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = lm(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, {
                    is: r.is
                }) : (e = o.createElement(n),
                n === "select" && (o = e,
                r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n),
                e[It] = t,
                e[$s] = r,
                A0(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (o = Al(n, r),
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
                        for (s = 0; s < gs.length; s++)
                            ee(gs[s], e);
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
                        Wd(e, r),
                        s = Cl(e, r),
                        ee("invalid", e);
                        break;
                    case "option":
                        s = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        s = ce({}, r, {
                            value: void 0
                        }),
                        ee("invalid", e);
                        break;
                    case "textarea":
                        qd(e, r),
                        s = Pl(e, r),
                        ee("invalid", e);
                        break;
                    default:
                        s = r
                    }
                    _l(n, s),
                    a = s;
                    for (i in a)
                        if (a.hasOwnProperty(i)) {
                            var l = a[i];
                            i === "style" ? dm(e, l) : i === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                            l != null && um(e, l)) : i === "children" ? typeof l == "string" ? (n !== "textarea" || l !== "") && Ds(e, l) : typeof l == "number" && Ds(e, "" + l) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Ls.hasOwnProperty(i) ? l != null && i === "onScroll" && ee("scroll", e) : l != null && Yu(e, i, l, o))
                        }
                    switch (n) {
                    case "input":
                        ki(e),
                        Kd(e, r, !1);
                        break;
                    case "textarea":
                        ki(e),
                        Gd(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + En(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        i = r.value,
                        i != null ? Tr(e, !!r.multiple, i, !1) : r.defaultValue != null && Tr(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof s.onClick == "function" && (e.onclick = yo)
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
            D0(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(T(166));
            if (n = Hn(Ws.current),
            Hn(Vt.current),
            _i(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[It] = t,
                (i = r.nodeValue !== n) && (e = rt,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        Ri(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && Ri(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                i && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[It] = t,
                t.stateNode = r
        }
        return Le(t),
        null;
    case 13:
        if (ne(oe),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (ie && nt !== null && t.mode & 1 && !(t.flags & 128))
                Jm(),
                Mr(),
                t.flags |= 98560,
                i = !1;
            else if (i = _i(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!i)
                        throw Error(T(318));
                    if (i = t.memoizedState,
                    i = i !== null ? i.dehydrated : null,
                    !i)
                        throw Error(T(317));
                    i[It] = t
                } else
                    Mr(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                Le(t),
                i = !1
            } else
                Pt !== null && (fu(Pt),
                Pt = null),
                i = !0;
            if (!i)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || oe.current & 1 ? ke === 0 && (ke = 3) : _c())),
        t.updateQueue !== null && (t.flags |= 4),
        Le(t),
        null);
    case 4:
        return Fr(),
        su(e, t),
        e === null && zs(t.stateNode.containerInfo),
        Le(t),
        null;
    case 10:
        return pc(t.type._context),
        Le(t),
        null;
    case 17:
        return Ye(t.type) && vo(),
        Le(t),
        null;
    case 19:
        if (ne(oe),
        i = t.memoizedState,
        i === null)
            return Le(t),
            null;
        if (r = (t.flags & 128) !== 0,
        o = i.rendering,
        o === null)
            if (r)
                us(i, !1);
            else {
                if (ke !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (o = jo(e),
                        o !== null) {
                            for (t.flags |= 128,
                            us(i, !1),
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
                i.tail !== null && ve() > Br && (t.flags |= 128,
                r = !0,
                us(i, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = jo(o),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    us(i, !0),
                    i.tail === null && i.tailMode === "hidden" && !o.alternate && !ie)
                        return Le(t),
                        null
                } else
                    2 * ve() - i.renderingStartTime > Br && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    us(i, !1),
                    t.lanes = 4194304);
            i.isBackwards ? (o.sibling = t.child,
            t.child = o) : (n = i.last,
            n !== null ? n.sibling = o : t.child = o,
            i.last = o)
        }
        return i.tail !== null ? (t = i.tail,
        i.rendering = t,
        i.tail = t.sibling,
        i.renderingStartTime = ve(),
        t.sibling = null,
        n = oe.current,
        Z(oe, r ? n & 1 | 2 : n & 1),
        t) : (Le(t),
        null);
    case 22:
    case 23:
        return Rc(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? tt & 1073741824 && (Le(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : Le(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(T(156, t.tag))
}
function B1(e, t) {
    switch (cc(t),
    t.tag) {
    case 1:
        return Ye(t.type) && vo(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return Fr(),
        ne(Ge),
        ne(Ve),
        xc(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return vc(t),
        null;
    case 13:
        if (ne(oe),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(T(340));
            Mr()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return ne(oe),
        null;
    case 4:
        return Fr(),
        null;
    case 10:
        return pc(t.type._context),
        null;
    case 22:
    case 23:
        return Rc(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var Di = !1
  , Oe = !1
  , z1 = typeof WeakSet == "function" ? WeakSet : Set
  , L = null;
function br(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                fe(e, t, r)
            }
        else
            n.current = null
}
function iu(e, t, n) {
    try {
        n()
    } catch (r) {
        fe(e, t, r)
    }
}
var Ff = !1;
function U1(e, t) {
    if (Ul = po,
    e = Vm(),
    lc(e)) {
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
    for ($l = {
        focusedElem: e,
        selectionRange: n
    },
    po = !1,
    L = t; L !== null; )
        if (t = L,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            L = e;
        else
            for (; L !== null; ) {
                t = L;
                try {
                    var v = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (v !== null) {
                                var x = v.memoizedProps
                                  , w = v.memoizedState
                                  , p = t.stateNode
                                  , m = p.getSnapshotBeforeUpdate(t.elementType === t.type ? x : Et(t.type, x), w);
                                p.__reactInternalSnapshotBeforeUpdate = m
                            }
                            break;
                        case 3:
                            var g = t.stateNode.containerInfo;
                            g.nodeType === 1 ? g.textContent = "" : g.nodeType === 9 && g.documentElement && g.removeChild(g.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(T(163))
                        }
                } catch (k) {
                    fe(t, t.return, k)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    L = e;
                    break
                }
                L = t.return
            }
    return v = Ff,
    Ff = !1,
    v
}
function Cs(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var s = r = r.next;
        do {
            if ((s.tag & e) === e) {
                var i = s.destroy;
                s.destroy = void 0,
                i !== void 0 && iu(t, n, i)
            }
            s = s.next
        } while (s !== r)
    }
}
function ta(e, t) {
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
function ou(e) {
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
function O0(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    O0(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[It],
    delete t[$s],
    delete t[Kl],
    delete t[N1],
    delete t[j1])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function M0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function Vf(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || M0(e.return))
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
function au(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = yo));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (au(e, t, n),
        e = e.sibling; e !== null; )
            au(e, t, n),
            e = e.sibling
}
function lu(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (lu(e, t, n),
        e = e.sibling; e !== null; )
            lu(e, t, n),
            e = e.sibling
}
var Ee = null
  , Tt = !1;
function un(e, t, n) {
    for (n = n.child; n !== null; )
        I0(e, t, n),
        n = n.sibling
}
function I0(e, t, n) {
    if (Ft && typeof Ft.onCommitFiberUnmount == "function")
        try {
            Ft.onCommitFiberUnmount(qo, n)
        } catch {}
    switch (n.tag) {
    case 5:
        Oe || br(n, t);
    case 6:
        var r = Ee
          , s = Tt;
        Ee = null,
        un(e, t, n),
        Ee = r,
        Tt = s,
        Ee !== null && (Tt ? (e = Ee,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ee.removeChild(n.stateNode));
        break;
    case 18:
        Ee !== null && (Tt ? (e = Ee,
        n = n.stateNode,
        e.nodeType === 8 ? qa(e.parentNode, n) : e.nodeType === 1 && qa(e, n),
        Fs(e)) : qa(Ee, n.stateNode));
        break;
    case 4:
        r = Ee,
        s = Tt,
        Ee = n.stateNode.containerInfo,
        Tt = !0,
        un(e, t, n),
        Ee = r,
        Tt = s;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Oe && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            s = r = r.next;
            do {
                var i = s
                  , o = i.destroy;
                i = i.tag,
                o !== void 0 && (i & 2 || i & 4) && iu(n, t, o),
                s = s.next
            } while (s !== r)
        }
        un(e, t, n);
        break;
    case 1:
        if (!Oe && (br(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (a) {
                fe(n, t, a)
            }
        un(e, t, n);
        break;
    case 21:
        un(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (Oe = (r = Oe) || n.memoizedState !== null,
        un(e, t, n),
        Oe = r) : un(e, t, n);
        break;
    default:
        un(e, t, n)
    }
}
function Bf(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new z1),
        t.forEach(function(r) {
            var s = Q1.bind(null, e, r);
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
                        Ee = a.stateNode,
                        Tt = !1;
                        break e;
                    case 3:
                        Ee = a.stateNode.containerInfo,
                        Tt = !0;
                        break e;
                    case 4:
                        Ee = a.stateNode.containerInfo,
                        Tt = !0;
                        break e
                    }
                    a = a.return
                }
                if (Ee === null)
                    throw Error(T(160));
                I0(i, o, s),
                Ee = null,
                Tt = !1;
                var l = s.alternate;
                l !== null && (l.return = null),
                s.return = null
            } catch (u) {
                fe(s, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            F0(t, e),
            t = t.sibling
}
function F0(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (Nt(t, e),
        Dt(e),
        r & 4) {
            try {
                Cs(3, e, e.return),
                ta(3, e)
            } catch (x) {
                fe(e, e.return, x)
            }
            try {
                Cs(5, e, e.return)
            } catch (x) {
                fe(e, e.return, x)
            }
        }
        break;
    case 1:
        Nt(t, e),
        Dt(e),
        r & 512 && n !== null && br(n, n.return);
        break;
    case 5:
        if (Nt(t, e),
        Dt(e),
        r & 512 && n !== null && br(n, n.return),
        e.flags & 32) {
            var s = e.stateNode;
            try {
                Ds(s, "")
            } catch (x) {
                fe(e, e.return, x)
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
                    a === "input" && i.type === "radio" && i.name != null && om(s, i),
                    Al(a, o);
                    var u = Al(a, i);
                    for (o = 0; o < l.length; o += 2) {
                        var f = l[o]
                          , d = l[o + 1];
                        f === "style" ? dm(s, d) : f === "dangerouslySetInnerHTML" ? um(s, d) : f === "children" ? Ds(s, d) : Yu(s, f, d, u)
                    }
                    switch (a) {
                    case "input":
                        El(s, i);
                        break;
                    case "textarea":
                        am(s, i);
                        break;
                    case "select":
                        var h = s._wrapperState.wasMultiple;
                        s._wrapperState.wasMultiple = !!i.multiple;
                        var y = i.value;
                        y != null ? Tr(s, !!i.multiple, y, !1) : h !== !!i.multiple && (i.defaultValue != null ? Tr(s, !!i.multiple, i.defaultValue, !0) : Tr(s, !!i.multiple, i.multiple ? [] : "", !1))
                    }
                    s[$s] = i
                } catch (x) {
                    fe(e, e.return, x)
                }
        }
        break;
    case 6:
        if (Nt(t, e),
        Dt(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(T(162));
            s = e.stateNode,
            i = e.memoizedProps;
            try {
                s.nodeValue = i
            } catch (x) {
                fe(e, e.return, x)
            }
        }
        break;
    case 3:
        if (Nt(t, e),
        Dt(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                Fs(t.containerInfo)
            } catch (x) {
                fe(e, e.return, x)
            }
        break;
    case 4:
        Nt(t, e),
        Dt(e);
        break;
    case 13:
        Nt(t, e),
        Dt(e),
        s = e.child,
        s.flags & 8192 && (i = s.memoizedState !== null,
        s.stateNode.isHidden = i,
        !i || s.alternate !== null && s.alternate.memoizedState !== null || (Tc = ve())),
        r & 4 && Bf(e);
        break;
    case 22:
        if (f = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Oe = (u = Oe) || f,
        Nt(t, e),
        Oe = u) : Nt(t, e),
        Dt(e),
        r & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !f && e.mode & 1)
                for (L = e,
                f = e.child; f !== null; ) {
                    for (d = L = f; L !== null; ) {
                        switch (h = L,
                        y = h.child,
                        h.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            Cs(4, h, h.return);
                            break;
                        case 1:
                            br(h, h.return);
                            var v = h.stateNode;
                            if (typeof v.componentWillUnmount == "function") {
                                r = h,
                                n = h.return;
                                try {
                                    t = r,
                                    v.props = t.memoizedProps,
                                    v.state = t.memoizedState,
                                    v.componentWillUnmount()
                                } catch (x) {
                                    fe(r, n, x)
                                }
                            }
                            break;
                        case 5:
                            br(h, h.return);
                            break;
                        case 22:
                            if (h.memoizedState !== null) {
                                Uf(d);
                                continue
                            }
                        }
                        y !== null ? (y.return = h,
                        L = y) : Uf(d)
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
                            a.style.display = cm("display", o))
                        } catch (x) {
                            fe(e, e.return, x)
                        }
                    }
                } else if (d.tag === 6) {
                    if (f === null)
                        try {
                            d.stateNode.nodeValue = u ? "" : d.memoizedProps
                        } catch (x) {
                            fe(e, e.return, x)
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
        Dt(e),
        r & 4 && Bf(e);
        break;
    case 21:
        break;
    default:
        Nt(t, e),
        Dt(e)
    }
}
function Dt(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (M0(n)) {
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
                var i = Vf(e);
                lu(e, i, s);
                break;
            case 3:
            case 4:
                var o = r.stateNode.containerInfo
                  , a = Vf(e);
                au(e, a, o);
                break;
            default:
                throw Error(T(161))
            }
        } catch (l) {
            fe(e, e.return, l)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function $1(e, t, n) {
    L = e,
    V0(e)
}
function V0(e, t, n) {
    for (var r = (e.mode & 1) !== 0; L !== null; ) {
        var s = L
          , i = s.child;
        if (s.tag === 22 && r) {
            var o = s.memoizedState !== null || Di;
            if (!o) {
                var a = s.alternate
                  , l = a !== null && a.memoizedState !== null || Oe;
                a = Di;
                var u = Oe;
                if (Di = o,
                (Oe = l) && !u)
                    for (L = s; L !== null; )
                        o = L,
                        l = o.child,
                        o.tag === 22 && o.memoizedState !== null ? $f(s) : l !== null ? (l.return = o,
                        L = l) : $f(s);
                for (; i !== null; )
                    L = i,
                    V0(i),
                    i = i.sibling;
                L = s,
                Di = a,
                Oe = u
            }
            zf(e)
        } else
            s.subtreeFlags & 8772 && i !== null ? (i.return = s,
            L = i) : zf(e)
    }
}
function zf(e) {
    for (; L !== null; ) {
        var t = L;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Oe || ta(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Oe)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var s = t.elementType === t.type ? n.memoizedProps : Et(t.type, n.memoizedProps);
                                r.componentDidUpdate(s, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var i = t.updateQueue;
                        i !== null && jf(t, i, r);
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
                            jf(t, o, n)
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
                                    d !== null && Fs(d)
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
                Oe || t.flags & 512 && ou(t)
            } catch (h) {
                fe(t, t.return, h)
            }
        }
        if (t === e) {
            L = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            L = n;
            break
        }
        L = t.return
    }
}
function Uf(e) {
    for (; L !== null; ) {
        var t = L;
        if (t === e) {
            L = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            L = n;
            break
        }
        L = t.return
    }
}
function $f(e) {
    for (; L !== null; ) {
        var t = L;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    ta(4, t)
                } catch (l) {
                    fe(t, n, l)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var s = t.return;
                    try {
                        r.componentDidMount()
                    } catch (l) {
                        fe(t, s, l)
                    }
                }
                var i = t.return;
                try {
                    ou(t)
                } catch (l) {
                    fe(t, i, l)
                }
                break;
            case 5:
                var o = t.return;
                try {
                    ou(t)
                } catch (l) {
                    fe(t, o, l)
                }
            }
        } catch (l) {
            fe(t, t.return, l)
        }
        if (t === e) {
            L = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return,
            L = a;
            break
        }
        L = t.return
    }
}
var H1 = Math.ceil
  , To = on.ReactCurrentDispatcher
  , Cc = on.ReactCurrentOwner
  , vt = on.ReactCurrentBatchConfig
  , G = 0
  , je = null
  , xe = null
  , Pe = 0
  , tt = 0
  , kr = An(0)
  , ke = 0
  , Ys = null
  , er = 0
  , na = 0
  , Ec = 0
  , Es = null
  , Ke = null
  , Tc = 0
  , Br = 1 / 0
  , qt = null
  , Po = !1
  , uu = null
  , Sn = null
  , Oi = !1
  , gn = null
  , Ro = 0
  , Ts = 0
  , cu = null
  , Ji = -1
  , Zi = 0;
function ze() {
    return G & 6 ? ve() : Ji !== -1 ? Ji : Ji = ve()
}
function Nn(e) {
    return e.mode & 1 ? G & 2 && Pe !== 0 ? Pe & -Pe : E1.transition !== null ? (Zi === 0 && (Zi = Sm()),
    Zi) : (e = X,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : Rm(e.type)),
    e) : 1
}
function _t(e, t, n, r) {
    if (50 < Ts)
        throw Ts = 0,
        cu = null,
        Error(T(185));
    si(e, n, r),
    (!(G & 2) || e !== je) && (e === je && (!(G & 2) && (na |= n),
    ke === 4 && pn(e, Pe)),
    Xe(e, r),
    n === 1 && G === 0 && !(t.mode & 1) && (Br = ve() + 500,
    Jo && Ln()))
}
function Xe(e, t) {
    var n = e.callbackNode;
    Ex(e, t);
    var r = ho(e, e === je ? Pe : 0);
    if (r === 0)
        n !== null && Qd(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && Qd(n),
        t === 1)
            e.tag === 0 ? C1(Hf.bind(null, e)) : Ym(Hf.bind(null, e)),
            k1(function() {
                !(G & 6) && Ln()
            }),
            n = null;
        else {
            switch (Nm(r)) {
            case 1:
                n = ec;
                break;
            case 4:
                n = bm;
                break;
            case 16:
                n = fo;
                break;
            case 536870912:
                n = km;
                break;
            default:
                n = fo
            }
            n = q0(n, B0.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function B0(e, t) {
    if (Ji = -1,
    Zi = 0,
    G & 6)
        throw Error(T(327));
    var n = e.callbackNode;
    if (Lr() && e.callbackNode !== n)
        return null;
    var r = ho(e, e === je ? Pe : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = _o(e, r);
    else {
        t = r;
        var s = G;
        G |= 2;
        var i = U0();
        (je !== e || Pe !== t) && (qt = null,
        Br = ve() + 500,
        qn(e, t));
        do
            try {
                q1();
                break
            } catch (a) {
                z0(e, a)
            }
        while (!0);
        hc(),
        To.current = i,
        G = s,
        xe !== null ? t = 0 : (je = null,
        Pe = 0,
        t = ke)
    }
    if (t !== 0) {
        if (t === 2 && (s = Il(e),
        s !== 0 && (r = s,
        t = du(e, s))),
        t === 1)
            throw n = Ys,
            qn(e, 0),
            pn(e, r),
            Xe(e, ve()),
            n;
        if (t === 6)
            pn(e, r);
        else {
            if (s = e.current.alternate,
            !(r & 30) && !W1(s) && (t = _o(e, r),
            t === 2 && (i = Il(e),
            i !== 0 && (r = i,
            t = du(e, i))),
            t === 1))
                throw n = Ys,
                qn(e, 0),
                pn(e, r),
                Xe(e, ve()),
                n;
            switch (e.finishedWork = s,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(T(345));
            case 2:
                Vn(e, Ke, qt);
                break;
            case 3:
                if (pn(e, r),
                (r & 130023424) === r && (t = Tc + 500 - ve(),
                10 < t)) {
                    if (ho(e, 0) !== 0)
                        break;
                    if (s = e.suspendedLanes,
                    (s & r) !== r) {
                        ze(),
                        e.pingedLanes |= e.suspendedLanes & s;
                        break
                    }
                    e.timeoutHandle = Wl(Vn.bind(null, e, Ke, qt), t);
                    break
                }
                Vn(e, Ke, qt);
                break;
            case 4:
                if (pn(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                s = -1; 0 < r; ) {
                    var o = 31 - Rt(r);
                    i = 1 << o,
                    o = t[o],
                    o > s && (s = o),
                    r &= ~i
                }
                if (r = s,
                r = ve() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * H1(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = Wl(Vn.bind(null, e, Ke, qt), r);
                    break
                }
                Vn(e, Ke, qt);
                break;
            case 5:
                Vn(e, Ke, qt);
                break;
            default:
                throw Error(T(329))
            }
        }
    }
    return Xe(e, ve()),
    e.callbackNode === n ? B0.bind(null, e) : null
}
function du(e, t) {
    var n = Es;
    return e.current.memoizedState.isDehydrated && (qn(e, t).flags |= 256),
    e = _o(e, t),
    e !== 2 && (t = Ke,
    Ke = n,
    t !== null && fu(t)),
    e
}
function fu(e) {
    Ke === null ? Ke = e : Ke.push.apply(Ke, e)
}
function W1(e) {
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
    for (t &= ~Ec,
    t &= ~na,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - Rt(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function Hf(e) {
    if (G & 6)
        throw Error(T(327));
    Lr();
    var t = ho(e, 0);
    if (!(t & 1))
        return Xe(e, ve()),
        null;
    var n = _o(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = Il(e);
        r !== 0 && (t = r,
        n = du(e, r))
    }
    if (n === 1)
        throw n = Ys,
        qn(e, 0),
        pn(e, t),
        Xe(e, ve()),
        n;
    if (n === 6)
        throw Error(T(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    Vn(e, Ke, qt),
    Xe(e, ve()),
    null
}
function Pc(e, t) {
    var n = G;
    G |= 1;
    try {
        return e(t)
    } finally {
        G = n,
        G === 0 && (Br = ve() + 500,
        Jo && Ln())
    }
}
function tr(e) {
    gn !== null && gn.tag === 0 && !(G & 6) && Lr();
    var t = G;
    G |= 1;
    var n = vt.transition
      , r = X;
    try {
        if (vt.transition = null,
        X = 1,
        e)
            return e()
    } finally {
        X = r,
        vt.transition = n,
        G = t,
        !(G & 6) && Ln()
    }
}
function Rc() {
    tt = kr.current,
    ne(kr)
}
function qn(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    b1(n)),
    xe !== null)
        for (n = xe.return; n !== null; ) {
            var r = n;
            switch (cc(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && vo();
                break;
            case 3:
                Fr(),
                ne(Ge),
                ne(Ve),
                xc();
                break;
            case 5:
                vc(r);
                break;
            case 4:
                Fr();
                break;
            case 13:
                ne(oe);
                break;
            case 19:
                ne(oe);
                break;
            case 10:
                pc(r.type._context);
                break;
            case 22:
            case 23:
                Rc()
            }
            n = n.return
        }
    if (je = e,
    xe = e = jn(e.current, null),
    Pe = tt = t,
    ke = 0,
    Ys = null,
    Ec = na = er = 0,
    Ke = Es = null,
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
function z0(e, t) {
    do {
        var n = xe;
        try {
            if (hc(),
            Yi.current = Eo,
            Co) {
                for (var r = le.memoizedState; r !== null; ) {
                    var s = r.queue;
                    s !== null && (s.pending = null),
                    r = r.next
                }
                Co = !1
            }
            if (Zn = 0,
            Ne = be = le = null,
            js = !1,
            Ks = 0,
            Cc.current = null,
            n === null || n.return === null) {
                ke = 1,
                Ys = t,
                xe = null;
                break
            }
            e: {
                var i = e
                  , o = n.return
                  , a = n
                  , l = t;
                if (t = Pe,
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
                    var y = _f(o);
                    if (y !== null) {
                        y.flags &= -257,
                        Af(y, o, a, i, t),
                        y.mode & 1 && Rf(i, u, t),
                        t = y,
                        l = u;
                        var v = t.updateQueue;
                        if (v === null) {
                            var x = new Set;
                            x.add(l),
                            t.updateQueue = x
                        } else
                            v.add(l);
                        break e
                    } else {
                        if (!(t & 1)) {
                            Rf(i, u, t),
                            _c();
                            break e
                        }
                        l = Error(T(426))
                    }
                } else if (ie && a.mode & 1) {
                    var w = _f(o);
                    if (w !== null) {
                        !(w.flags & 65536) && (w.flags |= 256),
                        Af(w, o, a, i, t),
                        dc(Vr(l, a));
                        break e
                    }
                }
                i = l = Vr(l, a),
                ke !== 4 && (ke = 2),
                Es === null ? Es = [i] : Es.push(i),
                i = o;
                do {
                    switch (i.tag) {
                    case 3:
                        i.flags |= 65536,
                        t &= -t,
                        i.lanes |= t;
                        var p = N0(i, l, t);
                        Nf(i, p);
                        break e;
                    case 1:
                        a = l;
                        var m = i.type
                          , g = i.stateNode;
                        if (!(i.flags & 128) && (typeof m.getDerivedStateFromError == "function" || g !== null && typeof g.componentDidCatch == "function" && (Sn === null || !Sn.has(g)))) {
                            i.flags |= 65536,
                            t &= -t,
                            i.lanes |= t;
                            var k = j0(i, a, t);
                            Nf(i, k);
                            break e
                        }
                    }
                    i = i.return
                } while (i !== null)
            }
            H0(n)
        } catch (j) {
            t = j,
            xe === n && n !== null && (xe = n = n.return);
            continue
        }
        break
    } while (!0)
}
function U0() {
    var e = To.current;
    return To.current = Eo,
    e === null ? Eo : e
}
function _c() {
    (ke === 0 || ke === 3 || ke === 2) && (ke = 4),
    je === null || !(er & 268435455) && !(na & 268435455) || pn(je, Pe)
}
function _o(e, t) {
    var n = G;
    G |= 2;
    var r = U0();
    (je !== e || Pe !== t) && (qt = null,
    qn(e, t));
    do
        try {
            K1();
            break
        } catch (s) {
            z0(e, s)
        }
    while (!0);
    if (hc(),
    G = n,
    To.current = r,
    xe !== null)
        throw Error(T(261));
    return je = null,
    Pe = 0,
    ke
}
function K1() {
    for (; xe !== null; )
        $0(xe)
}
function q1() {
    for (; xe !== null && !vx(); )
        $0(xe)
}
function $0(e) {
    var t = K0(e.alternate, e, tt);
    e.memoizedProps = e.pendingProps,
    t === null ? H0(e) : xe = t,
    Cc.current = null
}
function H0(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = B1(n, t),
            n !== null) {
                n.flags &= 32767,
                xe = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                ke = 6,
                xe = null;
                return
            }
        } else if (n = V1(n, t, tt),
        n !== null) {
            xe = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            xe = t;
            return
        }
        xe = t = e
    } while (t !== null);
    ke === 0 && (ke = 5)
}
function Vn(e, t, n) {
    var r = X
      , s = vt.transition;
    try {
        vt.transition = null,
        X = 1,
        G1(e, t, n, r)
    } finally {
        vt.transition = s,
        X = r
    }
    return null
}
function G1(e, t, n, r) {
    do
        Lr();
    while (gn !== null);
    if (G & 6)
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
    if (Tx(e, i),
    e === je && (xe = je = null,
    Pe = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Oi || (Oi = !0,
    q0(fo, function() {
        return Lr(),
        null
    })),
    i = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || i) {
        i = vt.transition,
        vt.transition = null;
        var o = X;
        X = 1;
        var a = G;
        G |= 4,
        Cc.current = null,
        U1(e, n),
        F0(n, e),
        p1($l),
        po = !!Ul,
        $l = Ul = null,
        e.current = n,
        $1(n),
        xx(),
        G = a,
        X = o,
        vt.transition = i
    } else
        e.current = n;
    if (Oi && (Oi = !1,
    gn = e,
    Ro = s),
    i = e.pendingLanes,
    i === 0 && (Sn = null),
    kx(n.stateNode),
    Xe(e, ve()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            s = t[n],
            r(s.value, {
                componentStack: s.stack,
                digest: s.digest
            });
    if (Po)
        throw Po = !1,
        e = uu,
        uu = null,
        e;
    return Ro & 1 && e.tag !== 0 && Lr(),
    i = e.pendingLanes,
    i & 1 ? e === cu ? Ts++ : (Ts = 0,
    cu = e) : Ts = 0,
    Ln(),
    null
}
function Lr() {
    if (gn !== null) {
        var e = Nm(Ro)
          , t = vt.transition
          , n = X;
        try {
            if (vt.transition = null,
            X = 16 > e ? 16 : e,
            gn === null)
                var r = !1;
            else {
                if (e = gn,
                gn = null,
                Ro = 0,
                G & 6)
                    throw Error(T(331));
                var s = G;
                for (G |= 4,
                L = e.current; L !== null; ) {
                    var i = L
                      , o = i.child;
                    if (L.flags & 16) {
                        var a = i.deletions;
                        if (a !== null) {
                            for (var l = 0; l < a.length; l++) {
                                var u = a[l];
                                for (L = u; L !== null; ) {
                                    var f = L;
                                    switch (f.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Cs(8, f, i)
                                    }
                                    var d = f.child;
                                    if (d !== null)
                                        d.return = f,
                                        L = d;
                                    else
                                        for (; L !== null; ) {
                                            f = L;
                                            var h = f.sibling
                                              , y = f.return;
                                            if (O0(f),
                                            f === u) {
                                                L = null;
                                                break
                                            }
                                            if (h !== null) {
                                                h.return = y,
                                                L = h;
                                                break
                                            }
                                            L = y
                                        }
                                }
                            }
                            var v = i.alternate;
                            if (v !== null) {
                                var x = v.child;
                                if (x !== null) {
                                    v.child = null;
                                    do {
                                        var w = x.sibling;
                                        x.sibling = null,
                                        x = w
                                    } while (x !== null)
                                }
                            }
                            L = i
                        }
                    }
                    if (i.subtreeFlags & 2064 && o !== null)
                        o.return = i,
                        L = o;
                    else
                        e: for (; L !== null; ) {
                            if (i = L,
                            i.flags & 2048)
                                switch (i.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Cs(9, i, i.return)
                                }
                            var p = i.sibling;
                            if (p !== null) {
                                p.return = i.return,
                                L = p;
                                break e
                            }
                            L = i.return
                        }
                }
                var m = e.current;
                for (L = m; L !== null; ) {
                    o = L;
                    var g = o.child;
                    if (o.subtreeFlags & 2064 && g !== null)
                        g.return = o,
                        L = g;
                    else
                        e: for (o = m; L !== null; ) {
                            if (a = L,
                            a.flags & 2048)
                                try {
                                    switch (a.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        ta(9, a)
                                    }
                                } catch (j) {
                                    fe(a, a.return, j)
                                }
                            if (a === o) {
                                L = null;
                                break e
                            }
                            var k = a.sibling;
                            if (k !== null) {
                                k.return = a.return,
                                L = k;
                                break e
                            }
                            L = a.return
                        }
                }
                if (G = s,
                Ln(),
                Ft && typeof Ft.onPostCommitFiberRoot == "function")
                    try {
                        Ft.onPostCommitFiberRoot(qo, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            X = n,
            vt.transition = t
        }
    }
    return !1
}
function Wf(e, t, n) {
    t = Vr(n, t),
    t = N0(e, t, 1),
    e = kn(e, t, 1),
    t = ze(),
    e !== null && (si(e, 1, t),
    Xe(e, t))
}
function fe(e, t, n) {
    if (e.tag === 3)
        Wf(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                Wf(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Sn === null || !Sn.has(r))) {
                    e = Vr(n, e),
                    e = j0(t, e, 1),
                    t = kn(t, e, 1),
                    e = ze(),
                    t !== null && (si(t, 1, e),
                    Xe(t, e));
                    break
                }
            }
            t = t.return
        }
}
function Y1(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = ze(),
    e.pingedLanes |= e.suspendedLanes & n,
    je === e && (Pe & n) === n && (ke === 4 || ke === 3 && (Pe & 130023424) === Pe && 500 > ve() - Tc ? qn(e, 0) : Ec |= n),
    Xe(e, t)
}
function W0(e, t) {
    t === 0 && (e.mode & 1 ? (t = ji,
    ji <<= 1,
    !(ji & 130023424) && (ji = 4194304)) : t = 1);
    var n = ze();
    e = nn(e, t),
    e !== null && (si(e, t, n),
    Xe(e, n))
}
function X1(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    W0(e, n)
}
function Q1(e, t) {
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
    W0(e, n)
}
var K0;
K0 = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Ge.current)
            qe = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return qe = !1,
                F1(e, t, n);
            qe = !!(e.flags & 131072)
        }
    else
        qe = !1,
        ie && t.flags & 1048576 && Xm(t, bo, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        Qi(e, t),
        e = t.pendingProps;
        var s = Or(t, Ve.current);
        Ar(t, n),
        s = bc(null, t, r, e, s, n);
        var i = kc();
        return t.flags |= 1,
        typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        Ye(r) ? (i = !0,
        xo(t)) : i = !1,
        t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null,
        gc(t),
        s.updater = ea,
        t.stateNode = s,
        s._reactInternals = t,
        Jl(t, r, e, n),
        t = tu(null, t, r, !0, i, n)) : (t.tag = 0,
        ie && i && uc(t),
        Be(null, t, s, n),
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
            s = t.tag = Z1(r),
            e = Et(r, e),
            s) {
            case 0:
                t = eu(null, t, r, e, n);
                break e;
            case 1:
                t = Of(null, t, r, e, n);
                break e;
            case 11:
                t = Lf(null, t, r, e, n);
                break e;
            case 14:
                t = Df(null, t, r, Et(r.type, e), n);
                break e
            }
            throw Error(T(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : Et(r, s),
        eu(e, t, r, s, n);
    case 1:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : Et(r, s),
        Of(e, t, r, s, n);
    case 3:
        e: {
            if (P0(t),
            e === null)
                throw Error(T(387));
            r = t.pendingProps,
            i = t.memoizedState,
            s = i.element,
            n0(e, t),
            No(t, r, null, n);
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
                    s = Vr(Error(T(423)), t),
                    t = Mf(e, t, r, n, s);
                    break e
                } else if (r !== s) {
                    s = Vr(Error(T(424)), t),
                    t = Mf(e, t, r, n, s);
                    break e
                } else
                    for (nt = bn(t.stateNode.containerInfo.firstChild),
                    rt = t,
                    ie = !0,
                    Pt = null,
                    n = e0(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (Mr(),
                r === s) {
                    t = rn(e, t, n);
                    break e
                }
                Be(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return r0(t),
        e === null && Yl(t),
        r = t.type,
        s = t.pendingProps,
        i = e !== null ? e.memoizedProps : null,
        o = s.children,
        Hl(r, s) ? o = null : i !== null && Hl(r, i) && (t.flags |= 32),
        T0(e, t),
        Be(e, t, o, n),
        t.child;
    case 6:
        return e === null && Yl(t),
        null;
    case 13:
        return R0(e, t, n);
    case 4:
        return yc(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = Ir(t, null, r, n) : Be(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : Et(r, s),
        Lf(e, t, r, s, n);
    case 7:
        return Be(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return Be(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return Be(e, t, t.pendingProps.children, n),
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
                    if (i.children === s.children && !Ge.current) {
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
                                    Xl(i.return, n, t),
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
                            Xl(o, n, t),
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
            Be(e, t, s.children, n),
            t = t.child
        }
        return t;
    case 9:
        return s = t.type,
        r = t.pendingProps.children,
        Ar(t, n),
        s = xt(s),
        r = r(s),
        t.flags |= 1,
        Be(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        s = Et(r, t.pendingProps),
        s = Et(r.type, s),
        Df(e, t, r, s, n);
    case 15:
        return C0(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        s = t.pendingProps,
        s = t.elementType === r ? s : Et(r, s),
        Qi(e, t),
        t.tag = 1,
        Ye(r) ? (e = !0,
        xo(t)) : e = !1,
        Ar(t, n),
        S0(t, r, s),
        Jl(t, r, s, n),
        tu(null, t, r, !0, e, n);
    case 19:
        return _0(e, t, n);
    case 22:
        return E0(e, t, n)
    }
    throw Error(T(156, t.tag))
}
;
function q0(e, t) {
    return wm(e, t)
}
function J1(e, t, n, r) {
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
function gt(e, t, n, r) {
    return new J1(e,t,n,r)
}
function Ac(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function Z1(e) {
    if (typeof e == "function")
        return Ac(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === Qu)
            return 11;
        if (e === Ju)
            return 14
    }
    return 2
}
function jn(e, t) {
    var n = e.alternate;
    return n === null ? (n = gt(e.tag, t, e.key, e.mode),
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
        Ac(e) && (o = 1);
    else if (typeof e == "string")
        o = 5;
    else
        e: switch (e) {
        case fr:
            return Gn(n.children, s, i, t);
        case Xu:
            o = 8,
            s |= 8;
            break;
        case kl:
            return e = gt(12, n, t, s | 2),
            e.elementType = kl,
            e.lanes = i,
            e;
        case Sl:
            return e = gt(13, n, t, s),
            e.elementType = Sl,
            e.lanes = i,
            e;
        case Nl:
            return e = gt(19, n, t, s),
            e.elementType = Nl,
            e.lanes = i,
            e;
        case rm:
            return ra(n, s, i, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case tm:
                    o = 10;
                    break e;
                case nm:
                    o = 9;
                    break e;
                case Qu:
                    o = 11;
                    break e;
                case Ju:
                    o = 14;
                    break e;
                case dn:
                    o = 16,
                    r = null;
                    break e
                }
            throw Error(T(130, e == null ? e : typeof e, ""))
        }
    return t = gt(o, n, t, s),
    t.elementType = e,
    t.type = r,
    t.lanes = i,
    t
}
function Gn(e, t, n, r) {
    return e = gt(7, e, r, t),
    e.lanes = n,
    e
}
function ra(e, t, n, r) {
    return e = gt(22, e, r, t),
    e.elementType = rm,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function tl(e, t, n) {
    return e = gt(6, e, null, t),
    e.lanes = n,
    e
}
function nl(e, t, n) {
    return t = gt(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function ew(e, t, n, r, s) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = Ma(0),
    this.expirationTimes = Ma(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = Ma(0),
    this.identifierPrefix = r,
    this.onRecoverableError = s,
    this.mutableSourceEagerHydrationData = null
}
function Lc(e, t, n, r, s, i, o, a, l) {
    return e = new ew(e,t,n,a,l),
    t === 1 ? (t = 1,
    i === !0 && (t |= 8)) : t = 0,
    i = gt(3, null, null, t),
    e.current = i,
    i.stateNode = e,
    i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    gc(i),
    e
}
function tw(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: dr,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function G0(e) {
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
                if (Ye(t.type)) {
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
        if (Ye(n))
            return Gm(e, n, t)
    }
    return t
}
function Y0(e, t, n, r, s, i, o, a, l) {
    return e = Lc(n, r, !0, e, s, i, o, a, l),
    e.context = G0(null),
    n = e.current,
    r = ze(),
    s = Nn(n),
    i = Qt(r, s),
    i.callback = t ?? null,
    kn(n, i, s),
    e.current.lanes = s,
    si(e, s, r),
    Xe(e, r),
    e
}
function sa(e, t, n, r) {
    var s = t.current
      , i = ze()
      , o = Nn(s);
    return n = G0(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = Qt(i, o),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = kn(s, t, o),
    e !== null && (_t(e, s, o, i),
    Gi(e, s, o)),
    o
}
function Ao(e) {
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
function Kf(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function Dc(e, t) {
    Kf(e, t),
    (e = e.alternate) && Kf(e, t)
}
function nw() {
    return null
}
var X0 = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function Oc(e) {
    this._internalRoot = e
}
ia.prototype.render = Oc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(T(409));
    sa(e, t, null, null)
}
;
ia.prototype.unmount = Oc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        tr(function() {
            sa(null, e, null, null)
        }),
        t[tn] = null
    }
}
;
function ia(e) {
    this._internalRoot = e
}
ia.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = Em();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < hn.length && t !== 0 && t < hn[n].priority; n++)
            ;
        hn.splice(n, 0, e),
        n === 0 && Pm(e)
    }
}
;
function Mc(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function oa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function qf() {}
function rw(e, t, n, r, s) {
    if (s) {
        if (typeof r == "function") {
            var i = r;
            r = function() {
                var u = Ao(o);
                i.call(u)
            }
        }
        var o = Y0(t, r, e, 0, null, !1, !1, "", qf);
        return e._reactRootContainer = o,
        e[tn] = o.current,
        zs(e.nodeType === 8 ? e.parentNode : e),
        tr(),
        o
    }
    for (; s = e.lastChild; )
        e.removeChild(s);
    if (typeof r == "function") {
        var a = r;
        r = function() {
            var u = Ao(l);
            a.call(u)
        }
    }
    var l = Lc(e, 0, !1, null, null, !1, !1, "", qf);
    return e._reactRootContainer = l,
    e[tn] = l.current,
    zs(e.nodeType === 8 ? e.parentNode : e),
    tr(function() {
        sa(t, l, n, r)
    }),
    l
}
function aa(e, t, n, r, s) {
    var i = n._reactRootContainer;
    if (i) {
        var o = i;
        if (typeof s == "function") {
            var a = s;
            s = function() {
                var l = Ao(o);
                a.call(l)
            }
        }
        sa(t, o, e, s)
    } else
        o = rw(n, t, e, s, r);
    return Ao(o)
}
jm = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = ms(t.pendingLanes);
            n !== 0 && (tc(t, n | 1),
            Xe(t, ve()),
            !(G & 6) && (Br = ve() + 500,
            Ln()))
        }
        break;
    case 13:
        tr(function() {
            var r = nn(e, 1);
            if (r !== null) {
                var s = ze();
                _t(r, e, 1, s)
            }
        }),
        Dc(e, 1)
    }
}
;
nc = function(e) {
    if (e.tag === 13) {
        var t = nn(e, 134217728);
        if (t !== null) {
            var n = ze();
            _t(t, e, 134217728, n)
        }
        Dc(e, 134217728)
    }
}
;
Cm = function(e) {
    if (e.tag === 13) {
        var t = Nn(e)
          , n = nn(e, t);
        if (n !== null) {
            var r = ze();
            _t(n, e, t, r)
        }
        Dc(e, t)
    }
}
;
Em = function() {
    return X
}
;
Tm = function(e, t) {
    var n = X;
    try {
        return X = e,
        t()
    } finally {
        X = n
    }
}
;
Dl = function(e, t, n) {
    switch (t) {
    case "input":
        if (El(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var s = Qo(r);
                    if (!s)
                        throw Error(T(90));
                    im(r),
                    El(r, s)
                }
            }
        }
        break;
    case "textarea":
        am(e, n);
        break;
    case "select":
        t = n.value,
        t != null && Tr(e, !!n.multiple, t, !1)
    }
}
;
pm = Pc;
mm = tr;
var sw = {
    usingClientEntryPoint: !1,
    Events: [oi, gr, Qo, fm, hm, Pc]
}
  , cs = {
    findFiberByHostInstance: Un,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , iw = {
    bundleType: cs.bundleType,
    version: cs.version,
    rendererPackageName: cs.rendererPackageName,
    rendererConfig: cs.rendererConfig,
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
        return e = vm(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: cs.findFiberByHostInstance || nw,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Mi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Mi.isDisabled && Mi.supportsFiber)
        try {
            qo = Mi.inject(iw),
            Ft = Mi
        } catch {}
}
at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sw;
at.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Mc(t))
        throw Error(T(200));
    return tw(e, t, null, n)
}
;
at.createRoot = function(e, t) {
    if (!Mc(e))
        throw Error(T(299));
    var n = !1
      , r = ""
      , s = X0;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
    t = Lc(e, 1, !1, null, null, n, !1, r, s),
    e[tn] = t.current,
    zs(e.nodeType === 8 ? e.parentNode : e),
    new Oc(t)
}
;
at.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(T(188)) : (e = Object.keys(e).join(","),
        Error(T(268, e)));
    return e = vm(t),
    e = e === null ? null : e.stateNode,
    e
}
;
at.flushSync = function(e) {
    return tr(e)
}
;
at.hydrate = function(e, t, n) {
    if (!oa(t))
        throw Error(T(200));
    return aa(null, e, t, !0, n)
}
;
at.hydrateRoot = function(e, t, n) {
    if (!Mc(e))
        throw Error(T(405));
    var r = n != null && n.hydratedSources || null
      , s = !1
      , i = ""
      , o = X0;
    if (n != null && (n.unstable_strictMode === !0 && (s = !0),
    n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    t = Y0(t, null, e, 1, n ?? null, s, !1, i, o),
    e[tn] = t.current,
    zs(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            s = n._getVersion,
            s = s(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, s] : t.mutableSourceEagerHydrationData.push(n, s);
    return new ia(t)
}
;
at.render = function(e, t, n) {
    if (!oa(t))
        throw Error(T(200));
    return aa(null, e, t, !1, n)
}
;
at.unmountComponentAtNode = function(e) {
    if (!oa(e))
        throw Error(T(40));
    return e._reactRootContainer ? (tr(function() {
        aa(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[tn] = null
        })
    }),
    !0) : !1
}
;
at.unstable_batchedUpdates = Pc;
at.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!oa(n))
        throw Error(T(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(T(38));
    return aa(e, t, n, !1, r)
}
;
at.version = "18.3.1-next-f1338f8080-20240426";
function Q0() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Q0)
        } catch (e) {
            console.error(e)
        }
}
Q0(),
Qp.exports = at;
var J0 = Qp.exports;
const ow = Vp(J0);
var Z0, Gf = J0;
Z0 = Gf.createRoot,
Gf.hydrateRoot;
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
var yn;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(yn || (yn = {}));
const Yf = "popstate";
function aw(e) {
    e === void 0 && (e = {});
    function t(r, s) {
        let {pathname: i, search: o, hash: a} = r.location;
        return hu("", {
            pathname: i,
            search: o,
            hash: a
        }, s.state && s.state.usr || null, s.state && s.state.key || "default")
    }
    function n(r, s) {
        return typeof s == "string" ? s : Lo(s)
    }
    return uw(t, n, null, e)
}
function ue(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function Ic(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function lw() {
    return Math.random().toString(36).substr(2, 8)
}
function Xf(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function hu(e, t, n, r) {
    return n === void 0 && (n = null),
    Xs({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? Xr(t) : t, {
        state: n,
        key: t && t.key || r || lw()
    })
}
function Lo(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function Xr(e) {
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
function uw(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: s=document.defaultView, v5Compat: i=!1} = r
      , o = s.history
      , a = yn.Pop
      , l = null
      , u = f();
    u == null && (u = 0,
    o.replaceState(Xs({}, o.state, {
        idx: u
    }), ""));
    function f() {
        return (o.state || {
            idx: null
        }).idx
    }
    function d() {
        a = yn.Pop;
        let w = f()
          , p = w == null ? null : w - u;
        u = w,
        l && l({
            action: a,
            location: x.location,
            delta: p
        })
    }
    function h(w, p) {
        a = yn.Push;
        let m = hu(x.location, w, p);
        u = f() + 1;
        let g = Xf(m, u)
          , k = x.createHref(m);
        try {
            o.pushState(g, "", k)
        } catch (j) {
            if (j instanceof DOMException && j.name === "DataCloneError")
                throw j;
            s.location.assign(k)
        }
        i && l && l({
            action: a,
            location: x.location,
            delta: 1
        })
    }
    function y(w, p) {
        a = yn.Replace;
        let m = hu(x.location, w, p);
        u = f();
        let g = Xf(m, u)
          , k = x.createHref(m);
        o.replaceState(g, "", k),
        i && l && l({
            action: a,
            location: x.location,
            delta: 0
        })
    }
    function v(w) {
        let p = s.location.origin !== "null" ? s.location.origin : s.location.href
          , m = typeof w == "string" ? w : Lo(w);
        return m = m.replace(/ $/, "%20"),
        ue(p, "No window.location.(origin|href) available to create URL for href: " + m),
        new URL(m,p)
    }
    let x = {
        get action() {
            return a
        },
        get location() {
            return e(s, o)
        },
        listen(w) {
            if (l)
                throw new Error("A history only accepts one active listener");
            return s.addEventListener(Yf, d),
            l = w,
            () => {
                s.removeEventListener(Yf, d),
                l = null
            }
        },
        createHref(w) {
            return t(s, w)
        },
        createURL: v,
        encodeLocation(w) {
            let p = v(w);
            return {
                pathname: p.pathname,
                search: p.search,
                hash: p.hash
            }
        },
        push: h,
        replace: y,
        go(w) {
            return o.go(w)
        }
    };
    return x
}
var Qf;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(Qf || (Qf = {}));
function cw(e, t, n) {
    return n === void 0 && (n = "/"),
    dw(e, t, n)
}
function dw(e, t, n, r) {
    let s = typeof t == "string" ? Xr(t) : t
      , i = zr(s.pathname || "/", n);
    if (i == null)
        return null;
    let o = eg(e);
    fw(o);
    let a = null;
    for (let l = 0; a == null && l < o.length; ++l) {
        let u = Sw(i);
        a = bw(o[l], u)
    }
    return a
}
function eg(e, t, n, r) {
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
        l.relativePath.startsWith("/") && (ue(l.relativePath.startsWith(r), 'Absolute route path "' + l.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        l.relativePath = l.relativePath.slice(r.length));
        let u = Cn([r, l.relativePath])
          , f = n.concat(l);
        i.children && i.children.length > 0 && (ue(i.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
        eg(i.children, t, f, u)),
        !(i.path == null && !i.index) && t.push({
            path: u,
            score: xw(u, i.index),
            routesMeta: f
        })
    }
    ;
    return e.forEach( (i, o) => {
        var a;
        if (i.path === "" || !((a = i.path) != null && a.includes("?")))
            s(i, o);
        else
            for (let l of tg(i.path))
                s(i, o, l)
    }
    ),
    t
}
function tg(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , s = n.endsWith("?")
      , i = n.replace(/\?$/, "");
    if (r.length === 0)
        return s ? [i, ""] : [i];
    let o = tg(r.join("/"))
      , a = [];
    return a.push(...o.map(l => l === "" ? i : [i, l].join("/"))),
    s && a.push(...o),
    a.map(l => e.startsWith("/") && l === "" ? "/" : l)
}
function fw(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : ww(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const hw = /^:[\w-]+$/
  , pw = 3
  , mw = 2
  , gw = 1
  , yw = 10
  , vw = -2
  , Jf = e => e === "*";
function xw(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(Jf) && (r += vw),
    t && (r += mw),
    n.filter(s => !Jf(s)).reduce( (s, i) => s + (hw.test(i) ? pw : i === "" ? gw : yw), r)
}
function ww(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, s) => r === t[s]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function bw(e, t, n) {
    let {routesMeta: r} = e
      , s = {}
      , i = "/"
      , o = [];
    for (let a = 0; a < r.length; ++a) {
        let l = r[a]
          , u = a === r.length - 1
          , f = i === "/" ? t : t.slice(i.length) || "/"
          , d = pu({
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
            pathname: Cn([i, d.pathname]),
            pathnameBase: Tw(Cn([i, d.pathnameBase])),
            route: h
        }),
        d.pathnameBase !== "/" && (i = Cn([i, d.pathnameBase]))
    }
    return o
}
function pu(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = kw(e.path, e.caseSensitive, e.end)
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
                let x = a[d] || "";
                o = i.slice(0, i.length - x.length).replace(/(.)\/+$/, "$1")
            }
            const v = a[d];
            return y && !v ? u[h] = void 0 : u[h] = (v || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: i,
        pathnameBase: o,
        pattern: e
    }
}
function kw(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Ic(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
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
function Sw(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Ic(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function zr(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
const Nw = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , jw = e => Nw.test(e);
function Cw(e, t) {
    t === void 0 && (t = "/");
    let {pathname: n, search: r="", hash: s=""} = typeof e == "string" ? Xr(e) : e, i;
    if (n)
        if (jw(n))
            i = n;
        else {
            if (n.includes("//")) {
                let o = n;
                n = n.replace(/\/\/+/g, "/"),
                Ic(!1, "Pathnames cannot have embedded double slashes - normalizing " + (o + " -> " + n))
            }
            n.startsWith("/") ? i = Zf(n.substring(1), "/") : i = Zf(n, t)
        }
    else
        i = t;
    return {
        pathname: i,
        search: Pw(r),
        hash: Rw(s)
    }
}
function Zf(e, t) {
    let n = t.replace(/\/+$/, "").split("/");
    return e.split("/").forEach(s => {
        s === ".." ? n.length > 1 && n.pop() : s !== "." && n.push(s)
    }
    ),
    n.length > 1 ? n.join("/") : "/"
}
function rl(e, t, n, r) {
    return "Cannot include a '" + e + "' character in a manually specified " + ("`to." + t + "` field [" + JSON.stringify(r) + "].  Please separate it out to the ") + ("`to." + n + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.'
}
function Ew(e) {
    return e.filter( (t, n) => n === 0 || t.route.path && t.route.path.length > 0)
}
function Fc(e, t) {
    let n = Ew(e);
    return t ? n.map( (r, s) => s === n.length - 1 ? r.pathname : r.pathnameBase) : n.map(r => r.pathnameBase)
}
function Vc(e, t, n, r) {
    r === void 0 && (r = !1);
    let s;
    typeof e == "string" ? s = Xr(e) : (s = Xs({}, e),
    ue(!s.pathname || !s.pathname.includes("?"), rl("?", "pathname", "search", s)),
    ue(!s.pathname || !s.pathname.includes("#"), rl("#", "pathname", "hash", s)),
    ue(!s.search || !s.search.includes("#"), rl("#", "search", "hash", s)));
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
    let l = Cw(s, a)
      , u = o && o !== "/" && o.endsWith("/")
      , f = (i || o === ".") && n.endsWith("/");
    return !l.pathname.endsWith("/") && (u || f) && (l.pathname += "/"),
    l
}
const Cn = e => e.join("/").replace(/\/\/+/g, "/")
  , Tw = e => e.replace(/\/+$/, "").replace(/^\/*/, "/")
  , Pw = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e
  , Rw = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;
function _w(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
const ng = ["post", "put", "patch", "delete"];
new Set(ng);
const Aw = ["get", ...ng];
new Set(Aw);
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
function Qs() {
    return Qs = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Qs.apply(this, arguments)
}
const la = b.createContext(null)
  , rg = b.createContext(null)
  , an = b.createContext(null)
  , ua = b.createContext(null)
  , Dn = b.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , sg = b.createContext(null);
function Lw(e, t) {
    let {relative: n} = t === void 0 ? {} : t;
    Qr() || ue(!1);
    let {basename: r, navigator: s} = b.useContext(an)
      , {hash: i, pathname: o, search: a} = da(e, {
        relative: n
    })
      , l = o;
    return r !== "/" && (l = o === "/" ? r : Cn([r, o])),
    s.createHref({
        pathname: l,
        search: a,
        hash: i
    })
}
function Qr() {
    return b.useContext(ua) != null
}
function Jr() {
    return Qr() || ue(!1),
    b.useContext(ua).location
}
function ig(e) {
    b.useContext(an).static || b.useLayoutEffect(e)
}
function ca() {
    let {isDataRoute: e} = b.useContext(Dn);
    return e ? Kw() : Dw()
}
function Dw() {
    Qr() || ue(!1);
    let e = b.useContext(la)
      , {basename: t, future: n, navigator: r} = b.useContext(an)
      , {matches: s} = b.useContext(Dn)
      , {pathname: i} = Jr()
      , o = JSON.stringify(Fc(s, n.v7_relativeSplatPath))
      , a = b.useRef(!1);
    return ig( () => {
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
        let d = Vc(u, JSON.parse(o), i, f.relative === "path");
        e == null && t !== "/" && (d.pathname = d.pathname === "/" ? t : Cn([t, d.pathname])),
        (f.replace ? r.replace : r.push)(d, f.state, f)
    }, [t, r, o, i, e])
}
function da(e, t) {
    let {relative: n} = t === void 0 ? {} : t
      , {future: r} = b.useContext(an)
      , {matches: s} = b.useContext(Dn)
      , {pathname: i} = Jr()
      , o = JSON.stringify(Fc(s, r.v7_relativeSplatPath));
    return b.useMemo( () => Vc(e, JSON.parse(o), i, n === "path"), [e, o, i, n])
}
function Ow(e, t) {
    return Mw(e, t)
}
function Mw(e, t, n, r) {
    Qr() || ue(!1);
    let {navigator: s} = b.useContext(an)
      , {matches: i} = b.useContext(Dn)
      , o = i[i.length - 1]
      , a = o ? o.params : {};
    o && o.pathname;
    let l = o ? o.pathnameBase : "/";
    o && o.route;
    let u = Jr(), f;
    if (t) {
        var d;
        let w = typeof t == "string" ? Xr(t) : t;
        l === "/" || (d = w.pathname) != null && d.startsWith(l) || ue(!1),
        f = w
    } else
        f = u;
    let h = f.pathname || "/"
      , y = h;
    if (l !== "/") {
        let w = l.replace(/^\//, "").split("/");
        y = "/" + h.replace(/^\//, "").split("/").slice(w.length).join("/")
    }
    let v = cw(e, {
        pathname: y
    })
      , x = zw(v && v.map(w => Object.assign({}, w, {
        params: Object.assign({}, a, w.params),
        pathname: Cn([l, s.encodeLocation ? s.encodeLocation(w.pathname).pathname : w.pathname]),
        pathnameBase: w.pathnameBase === "/" ? l : Cn([l, s.encodeLocation ? s.encodeLocation(w.pathnameBase).pathname : w.pathnameBase])
    })), i, n, r);
    return t && x ? b.createElement(ua.Provider, {
        value: {
            location: Qs({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, f),
            navigationType: yn.Pop
        }
    }, x) : x
}
function Iw() {
    let e = Ww()
      , t = _w(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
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
const Fw = b.createElement(Iw, null);
class Vw extends b.Component {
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
        return this.state.error !== void 0 ? b.createElement(Dn.Provider, {
            value: this.props.routeContext
        }, b.createElement(sg.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function Bw(e) {
    let {routeContext: t, match: n, children: r} = e
      , s = b.useContext(la);
    return s && s.static && s.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (s.staticContext._deepestRenderedBoundaryId = n.route.id),
    b.createElement(Dn.Provider, {
        value: t
    }, r)
}
function zw(e, t, n, r) {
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
        f >= 0 || ue(!1),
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
                  , v = d.route.loader && h[d.route.id] === void 0 && (!y || y[d.route.id] === void 0);
                if (d.route.lazy || v) {
                    l = !0,
                    u >= 0 ? o = o.slice(0, u + 1) : o = [o[0]];
                    break
                }
            }
        }
    return o.reduceRight( (f, d, h) => {
        let y, v = !1, x = null, w = null;
        n && (y = a && d.route.id ? a[d.route.id] : void 0,
        x = d.route.errorElement || Fw,
        l && (u < 0 && h === 0 ? (qw("route-fallback"),
        v = !0,
        w = null) : u === h && (v = !0,
        w = d.route.hydrateFallbackElement || null)));
        let p = t.concat(o.slice(0, h + 1))
          , m = () => {
            let g;
            return y ? g = x : v ? g = w : d.route.Component ? g = b.createElement(d.route.Component, null) : d.route.element ? g = d.route.element : g = f,
            b.createElement(Bw, {
                match: d,
                routeContext: {
                    outlet: f,
                    matches: p,
                    isDataRoute: n != null
                },
                children: g
            })
        }
        ;
        return n && (d.route.ErrorBoundary || d.route.errorElement || h === 0) ? b.createElement(Vw, {
            location: n.location,
            revalidation: n.revalidation,
            component: x,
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
var og = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e
}(og || {})
  , ag = function(e) {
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
}(ag || {});
function Uw(e) {
    let t = b.useContext(la);
    return t || ue(!1),
    t
}
function $w(e) {
    let t = b.useContext(rg);
    return t || ue(!1),
    t
}
function Hw(e) {
    let t = b.useContext(Dn);
    return t || ue(!1),
    t
}
function lg(e) {
    let t = Hw()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || ue(!1),
    n.route.id
}
function Ww() {
    var e;
    let t = b.useContext(sg)
      , n = $w()
      , r = lg();
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function Kw() {
    let {router: e} = Uw(og.UseNavigateStable)
      , t = lg(ag.UseNavigateStable)
      , n = b.useRef(!1);
    return ig( () => {
        n.current = !0
    }
    ),
    b.useCallback(function(s, i) {
        i === void 0 && (i = {}),
        n.current && (typeof s == "number" ? e.navigate(s) : e.navigate(s, Qs({
            fromRouteId: t
        }, i)))
    }, [e, t])
}
const eh = {};
function qw(e, t, n) {
    eh[e] || (eh[e] = !0)
}
function Gw(e, t) {
    e == null || e.v7_startTransition,
    e == null || e.v7_relativeSplatPath
}
function Bc(e) {
    let {to: t, replace: n, state: r, relative: s} = e;
    Qr() || ue(!1);
    let {future: i, static: o} = b.useContext(an)
      , {matches: a} = b.useContext(Dn)
      , {pathname: l} = Jr()
      , u = ca()
      , f = Vc(t, Fc(a, i.v7_relativeSplatPath), l, s === "path")
      , d = JSON.stringify(f);
    return b.useEffect( () => u(JSON.parse(d), {
        replace: n,
        state: r,
        relative: s
    }), [u, d, s, n, r]),
    null
}
function jt(e) {
    ue(!1)
}
function Yw(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: s=yn.Pop, navigator: i, static: o=!1, future: a} = e;
    Qr() && ue(!1);
    let l = t.replace(/^\/*/, "/")
      , u = b.useMemo( () => ({
        basename: l,
        navigator: i,
        static: o,
        future: Qs({
            v7_relativeSplatPath: !1
        }, a)
    }), [l, a, i, o]);
    typeof r == "string" && (r = Xr(r));
    let {pathname: f="/", search: d="", hash: h="", state: y=null, key: v="default"} = r
      , x = b.useMemo( () => {
        let w = zr(f, l);
        return w == null ? null : {
            location: {
                pathname: w,
                search: d,
                hash: h,
                state: y,
                key: v
            },
            navigationType: s
        }
    }
    , [l, f, d, h, y, v, s]);
    return x == null ? null : b.createElement(an.Provider, {
        value: u
    }, b.createElement(ua.Provider, {
        children: n,
        value: x
    }))
}
function th(e) {
    let {children: t, location: n} = e;
    return Ow(mu(t), n)
}
new Promise( () => {}
);
function mu(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return b.Children.forEach(e, (r, s) => {
        if (!b.isValidElement(r))
            return;
        let i = [...t, s];
        if (r.type === b.Fragment) {
            n.push.apply(n, mu(r.props.children, i));
            return
        }
        r.type !== jt && ue(!1),
        !r.props.index || !r.props.children || ue(!1);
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
        r.props.children && (o.children = mu(r.props.children, i)),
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
function Do() {
    return Do = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Do.apply(this, arguments)
}
function ug(e, t) {
    if (e == null)
        return {};
    var n = {}, r = Object.keys(e), s, i;
    for (i = 0; i < r.length; i++)
        s = r[i],
        !(t.indexOf(s) >= 0) && (n[s] = e[s]);
    return n
}
function Xw(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}
function Qw(e, t) {
    return e.button === 0 && (!t || t === "_self") && !Xw(e)
}
const Jw = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "viewTransition"]
  , Zw = ["aria-current", "caseSensitive", "className", "end", "style", "to", "viewTransition", "children"]
  , eb = "6";
try {
    window.__reactRouterVersion = eb
} catch {}
const tb = b.createContext({
    isTransitioning: !1
})
  , nb = "startTransition"
  , nh = Yv[nb];
function rb(e) {
    let {basename: t, children: n, future: r, window: s} = e
      , i = b.useRef();
    i.current == null && (i.current = aw({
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
        u && nh ? nh( () => l(d)) : l(d)
    }
    , [l, u]);
    return b.useLayoutEffect( () => o.listen(f), [o, f]),
    b.useEffect( () => Gw(r), [r]),
    b.createElement(Yw, {
        basename: t,
        children: n,
        location: a.location,
        navigationType: a.action,
        navigator: o,
        future: r
    })
}
const sb = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u"
  , ib = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , Ur = b.forwardRef(function(t, n) {
    let {onClick: r, relative: s, reloadDocument: i, replace: o, state: a, target: l, to: u, preventScrollReset: f, viewTransition: d} = t, h = ug(t, Jw), {basename: y} = b.useContext(an), v, x = !1;
    if (typeof u == "string" && ib.test(u) && (v = u,
    sb))
        try {
            let g = new URL(window.location.href)
              , k = u.startsWith("//") ? new URL(g.protocol + u) : new URL(u)
              , j = zr(k.pathname, y);
            k.origin === g.origin && j != null ? u = j + k.search + k.hash : x = !0
        } catch {}
    let w = Lw(u, {
        relative: s
    })
      , p = lb(u, {
        replace: o,
        state: a,
        target: l,
        preventScrollReset: f,
        relative: s,
        viewTransition: d
    });
    function m(g) {
        r && r(g),
        g.defaultPrevented || p(g)
    }
    return b.createElement("a", Do({}, h, {
        href: v || w,
        onClick: x || i ? r : m,
        ref: n,
        target: l
    }))
})
  , ob = b.forwardRef(function(t, n) {
    let {"aria-current": r="page", caseSensitive: s=!1, className: i="", end: o=!1, style: a, to: l, viewTransition: u, children: f} = t
      , d = ug(t, Zw)
      , h = da(l, {
        relative: d.relative
    })
      , y = Jr()
      , v = b.useContext(rg)
      , {navigator: x, basename: w} = b.useContext(an)
      , p = v != null && ub(h) && u === !0
      , m = x.encodeLocation ? x.encodeLocation(h).pathname : h.pathname
      , g = y.pathname
      , k = v && v.navigation && v.navigation.location ? v.navigation.location.pathname : null;
    s || (g = g.toLowerCase(),
    k = k ? k.toLowerCase() : null,
    m = m.toLowerCase()),
    k && w && (k = zr(k, w) || k);
    const j = m !== "/" && m.endsWith("/") ? m.length - 1 : m.length;
    let E = g === m || !o && g.startsWith(m) && g.charAt(j) === "/", S = k != null && (k === m || !o && k.startsWith(m) && k.charAt(m.length) === "/"), C = {
        isActive: E,
        isPending: S,
        isTransitioning: p
    }, D = E ? r : void 0, A;
    typeof i == "function" ? A = i(C) : A = [i, E ? "active" : null, S ? "pending" : null, p ? "transitioning" : null].filter(Boolean).join(" ");
    let Y = typeof a == "function" ? a(C) : a;
    return b.createElement(Ur, Do({}, d, {
        "aria-current": D,
        className: A,
        ref: n,
        style: Y,
        to: l,
        viewTransition: u
    }), typeof f == "function" ? f(C) : f)
});
var gu;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(gu || (gu = {}));
var rh;
(function(e) {
    e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(rh || (rh = {}));
function ab(e) {
    let t = b.useContext(la);
    return t || ue(!1),
    t
}
function lb(e, t) {
    let {target: n, replace: r, state: s, preventScrollReset: i, relative: o, viewTransition: a} = t === void 0 ? {} : t
      , l = ca()
      , u = Jr()
      , f = da(e, {
        relative: o
    });
    return b.useCallback(d => {
        if (Qw(d, n)) {
            d.preventDefault();
            let h = r !== void 0 ? r : Lo(u) === Lo(f);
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
function ub(e, t) {
    t === void 0 && (t = {});
    let n = b.useContext(tb);
    n == null && ue(!1);
    let {basename: r} = ab(gu.useViewTransitionState)
      , s = da(e, {
        relative: t.relative
    });
    if (!n.isTransitioning)
        return !1;
    let i = zr(n.currentLocation.pathname, r) || n.currentLocation.pathname
      , o = zr(n.nextLocation.pathname, r) || n.nextLocation.pathname;
    return pu(s.pathname, o) != null || pu(s.pathname, i) != null
}
function cb(e) {
    if (typeof document > "u")
        return;
    let t = document.head || document.getElementsByTagName("head")[0]
      , n = document.createElement("style");
    n.type = "text/css",
    t.appendChild(n),
    n.styleSheet ? n.styleSheet.cssText = e : n.appendChild(document.createTextNode(e))
}
const db = e => {
    switch (e) {
    case "success":
        return pb;
    case "info":
        return gb;
    case "warning":
        return mb;
    case "error":
        return yb;
    default:
        return null
    }
}
  , fb = Array(12).fill(0)
  , hb = ({visible: e, className: t}) => P.createElement("div", {
    className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
    "data-visible": e
}, P.createElement("div", {
    className: "sonner-spinner"
}, fb.map( (n, r) => P.createElement("div", {
    className: "sonner-loading-bar",
    key: `spinner-bar-${r}`
}))))
  , pb = P.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, P.createElement("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
    clipRule: "evenodd"
}))
  , mb = P.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    height: "20",
    width: "20"
}, P.createElement("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
    clipRule: "evenodd"
}))
  , gb = P.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, P.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
    clipRule: "evenodd"
}))
  , yb = P.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, P.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
    clipRule: "evenodd"
}))
  , vb = P.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
}, P.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
}), P.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
}))
  , xb = () => {
    const [e,t] = P.useState(document.hidden);
    return P.useEffect( () => {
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
let yu = 1;
class wb {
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
              , i = typeof (t == null ? void 0 : t.id) == "number" || ((n = t.id) == null ? void 0 : n.length) > 0 ? t.id : yu++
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
                P.isValidElement(u))
                    i = !1,
                    this.create({
                        id: r,
                        type: "default",
                        message: u
                    });
                else if (kb(u) && !u.ok) {
                    i = !1;
                    const d = typeof n.error == "function" ? await n.error(`HTTP error! status: ${u.status}`) : n.error
                      , h = typeof n.description == "function" ? await n.description(`HTTP error! status: ${u.status}`) : n.description
                      , v = typeof d == "object" && !P.isValidElement(d) ? d : {
                        message: d
                    };
                    this.create({
                        id: r,
                        type: "error",
                        description: h,
                        ...v
                    })
                } else if (u instanceof Error) {
                    i = !1;
                    const d = typeof n.error == "function" ? await n.error(u) : n.error
                      , h = typeof n.description == "function" ? await n.description(u) : n.description
                      , v = typeof d == "object" && !P.isValidElement(d) ? d : {
                        message: d
                    };
                    this.create({
                        id: r,
                        type: "error",
                        description: h,
                        ...v
                    })
                } else if (n.success !== void 0) {
                    i = !1;
                    const d = typeof n.success == "function" ? await n.success(u) : n.success
                      , h = typeof n.description == "function" ? await n.description(u) : n.description
                      , v = typeof d == "object" && !P.isValidElement(d) ? d : {
                        message: d
                    };
                    this.create({
                        id: r,
                        type: "success",
                        description: h,
                        ...v
                    })
                }
            }
            ).catch(async u => {
                if (o = ["reject", u],
                n.error !== void 0) {
                    i = !1;
                    const f = typeof n.error == "function" ? await n.error(u) : n.error
                      , d = typeof n.description == "function" ? await n.description(u) : n.description
                      , y = typeof f == "object" && !P.isValidElement(f) ? f : {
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
            const r = (n == null ? void 0 : n.id) || yu++;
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
const We = new wb
  , bb = (e, t) => {
    const n = (t == null ? void 0 : t.id) || yu++;
    return We.addToast({
        title: e,
        ...t,
        id: n
    }),
    n
}
  , kb = e => e && typeof e == "object" && "ok"in e && typeof e.ok == "boolean" && "status"in e && typeof e.status == "number"
  , Sb = bb
  , Nb = () => We.toasts
  , jb = () => We.getActiveToasts()
  , te = Object.assign(Sb, {
    success: We.success,
    info: We.info,
    warning: We.warning,
    error: We.error,
    custom: We.custom,
    message: We.message,
    promise: We.promise,
    dismiss: We.dismiss,
    loading: We.loading
}, {
    getHistory: Nb,
    getToasts: jb
});
cb("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
function Ii(e) {
    return e.label !== void 0
}
const Cb = 3
  , Eb = "24px"
  , Tb = "16px"
  , sh = 4e3
  , Pb = 356
  , Rb = 14
  , _b = 45
  , Ab = 200;
function Ot(...e) {
    return e.filter(Boolean).join(" ")
}
function Lb(e) {
    const [t,n] = e.split("-")
      , r = [];
    return t && r.push(t),
    n && r.push(n),
    r
}
const Db = e => {
    var t, n, r, s, i, o, a, l, u;
    const {invert: f, toast: d, unstyled: h, interacting: y, setHeights: v, visibleToasts: x, heights: w, index: p, toasts: m, expanded: g, removeToast: k, defaultRichColors: j, closeButton: E, style: S, cancelButtonStyle: C, actionButtonStyle: D, className: A="", descriptionClassName: Y="", duration: we, position: pe, gap: me, expandByDefault: ut, classNames: H, icons: U, closeButtonAriaLabel: R="Close toast"} = e
      , [M,_] = P.useState(null)
      , [W,J] = P.useState(null)
      , [I,$] = P.useState(!1)
      , [K,se] = P.useState(!1)
      , [ge,F] = P.useState(!1)
      , [Je,Ut] = P.useState(!1)
      , [$t,Ht] = P.useState(!1)
      , [Ta,Wt] = P.useState(0)
      , [kv,Rd] = P.useState(0)
      , ns = P.useRef(d.duration || we || sh)
      , _d = P.useRef(null)
      , Kt = P.useRef(null)
      , Sv = p === 0
      , Nv = p + 1 <= x
      , Ze = d.type
      , or = d.dismissible !== !1
      , jv = d.className || ""
      , Cv = d.descriptionClassName || ""
      , yi = P.useMemo( () => w.findIndex(B => B.toastId === d.id) || 0, [w, d.id])
      , Ev = P.useMemo( () => {
        var B;
        return (B = d.closeButton) != null ? B : E
    }
    , [d.closeButton, E])
      , Ad = P.useMemo( () => d.duration || we || sh, [d.duration, we])
      , Pa = P.useRef(0)
      , ar = P.useRef(0)
      , Ld = P.useRef(0)
      , lr = P.useRef(null)
      , [Tv,Pv] = pe.split("-")
      , Dd = P.useMemo( () => w.reduce( (B, Se, _e) => _e >= yi ? B : B + Se.height, 0), [w, yi])
      , Od = xb()
      , Rv = d.invert || f
      , Ra = Ze === "loading";
    ar.current = P.useMemo( () => yi * me + Dd, [yi, Dd]),
    P.useEffect( () => {
        ns.current = Ad
    }
    , [Ad]),
    P.useEffect( () => {
        $(!0)
    }
    , []),
    P.useEffect( () => {
        const B = Kt.current;
        if (B) {
            const Se = B.getBoundingClientRect().height;
            return Rd(Se),
            v(_e => [{
                toastId: d.id,
                height: Se,
                position: d.position
            }, ..._e]),
            () => v(_e => _e.filter(et => et.toastId !== d.id))
        }
    }
    , [v, d.id]),
    P.useLayoutEffect( () => {
        if (!I)
            return;
        const B = Kt.current
          , Se = B.style.height;
        B.style.height = "auto";
        const _e = B.getBoundingClientRect().height;
        B.style.height = Se,
        Rd(_e),
        v(et => et.find(Ce => Ce.toastId === d.id) ? et.map(Ce => Ce.toastId === d.id ? {
            ...Ce,
            height: _e
        } : Ce) : [{
            toastId: d.id,
            height: _e,
            position: d.position
        }, ...et])
    }
    , [I, d.title, d.description, v, d.id, d.jsx, d.action, d.cancel]);
    const ln = P.useCallback( () => {
        se(!0),
        Wt(ar.current),
        v(B => B.filter(Se => Se.toastId !== d.id)),
        setTimeout( () => {
            k(d)
        }
        , Ab)
    }
    , [d, k, v, ar]);
    P.useEffect( () => {
        if (d.promise && Ze === "loading" || d.duration === 1 / 0 || d.type === "loading")
            return;
        let B;
        return g || y || Od ? ( () => {
            if (Ld.current < Pa.current) {
                const et = new Date().getTime() - Pa.current;
                ns.current = ns.current - et
            }
            Ld.current = new Date().getTime()
        }
        )() : ( () => {
            ns.current !== 1 / 0 && (Pa.current = new Date().getTime(),
            B = setTimeout( () => {
                d.onAutoClose == null || d.onAutoClose.call(d, d),
                ln()
            }
            , ns.current))
        }
        )(),
        () => clearTimeout(B)
    }
    , [g, y, d, Ze, Od, ln]),
    P.useEffect( () => {
        d.delete && (ln(),
        d.onDismiss == null || d.onDismiss.call(d, d))
    }
    , [ln, d.delete]);
    function _v() {
        var B;
        if (U != null && U.loading) {
            var Se;
            return P.createElement("div", {
                className: Ot(H == null ? void 0 : H.loader, d == null || (Se = d.classNames) == null ? void 0 : Se.loader, "sonner-loader"),
                "data-visible": Ze === "loading"
            }, U.loading)
        }
        return P.createElement(hb, {
            className: Ot(H == null ? void 0 : H.loader, d == null || (B = d.classNames) == null ? void 0 : B.loader),
            visible: Ze === "loading"
        })
    }
    const Av = d.icon || (U == null ? void 0 : U[Ze]) || db(Ze);
    var Md, Id;
    return P.createElement("li", {
        tabIndex: 0,
        ref: Kt,
        className: Ot(A, jv, H == null ? void 0 : H.toast, d == null || (t = d.classNames) == null ? void 0 : t.toast, H == null ? void 0 : H.default, H == null ? void 0 : H[Ze], d == null || (n = d.classNames) == null ? void 0 : n[Ze]),
        "data-sonner-toast": "",
        "data-rich-colors": (Md = d.richColors) != null ? Md : j,
        "data-styled": !(d.jsx || d.unstyled || h),
        "data-mounted": I,
        "data-promise": !!d.promise,
        "data-swiped": $t,
        "data-removed": K,
        "data-visible": Nv,
        "data-y-position": Tv,
        "data-x-position": Pv,
        "data-index": p,
        "data-front": Sv,
        "data-swiping": ge,
        "data-dismissible": or,
        "data-type": Ze,
        "data-invert": Rv,
        "data-swipe-out": Je,
        "data-swipe-direction": W,
        "data-expanded": !!(g || ut && I),
        "data-testid": d.testId,
        style: {
            "--index": p,
            "--toasts-before": p,
            "--z-index": m.length - p,
            "--offset": `${K ? Ta : ar.current}px`,
            "--initial-height": ut ? "auto" : `${kv}px`,
            ...S,
            ...d.style
        },
        onDragEnd: () => {
            F(!1),
            _(null),
            lr.current = null
        }
        ,
        onPointerDown: B => {
            B.button !== 2 && (Ra || !or || (_d.current = new Date,
            Wt(ar.current),
            B.target.setPointerCapture(B.pointerId),
            B.target.tagName !== "BUTTON" && (F(!0),
            lr.current = {
                x: B.clientX,
                y: B.clientY
            })))
        }
        ,
        onPointerUp: () => {
            var B, Se, _e;
            if (Je || !or)
                return;
            lr.current = null;
            const et = Number(((B = Kt.current) == null ? void 0 : B.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0)
              , vi = Number(((Se = Kt.current) == null ? void 0 : Se.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0)
              , Ce = new Date().getTime() - ((_e = _d.current) == null ? void 0 : _e.getTime())
              , ct = M === "x" ? et : vi
              , xi = Math.abs(ct) / Ce;
            if (Math.abs(ct) >= _b || xi > .11) {
                Wt(ar.current),
                d.onDismiss == null || d.onDismiss.call(d, d),
                J(M === "x" ? et > 0 ? "right" : "left" : vi > 0 ? "down" : "up"),
                ln(),
                Ut(!0);
                return
            } else {
                var kt, St;
                (kt = Kt.current) == null || kt.style.setProperty("--swipe-amount-x", "0px"),
                (St = Kt.current) == null || St.style.setProperty("--swipe-amount-y", "0px")
            }
            Ht(!1),
            F(!1),
            _(null)
        }
        ,
        onPointerMove: B => {
            var Se, _e, et;
            if (!lr.current || !or || ((Se = window.getSelection()) == null ? void 0 : Se.toString().length) > 0)
                return;
            const Ce = B.clientY - lr.current.y
              , ct = B.clientX - lr.current.x;
            var xi;
            const kt = (xi = e.swipeDirections) != null ? xi : Lb(pe);
            !M && (Math.abs(ct) > 1 || Math.abs(Ce) > 1) && _(Math.abs(ct) > Math.abs(Ce) ? "x" : "y");
            let St = {
                x: 0,
                y: 0
            };
            const Fd = Mn => 1 / (1.5 + Math.abs(Mn) / 20);
            if (M === "y") {
                if (kt.includes("top") || kt.includes("bottom"))
                    if (kt.includes("top") && Ce < 0 || kt.includes("bottom") && Ce > 0)
                        St.y = Ce;
                    else {
                        const Mn = Ce * Fd(Ce);
                        St.y = Math.abs(Mn) < Math.abs(Ce) ? Mn : Ce
                    }
            } else if (M === "x" && (kt.includes("left") || kt.includes("right")))
                if (kt.includes("left") && ct < 0 || kt.includes("right") && ct > 0)
                    St.x = ct;
                else {
                    const Mn = ct * Fd(ct);
                    St.x = Math.abs(Mn) < Math.abs(ct) ? Mn : ct
                }
            (Math.abs(St.x) > 0 || Math.abs(St.y) > 0) && Ht(!0),
            (_e = Kt.current) == null || _e.style.setProperty("--swipe-amount-x", `${St.x}px`),
            (et = Kt.current) == null || et.style.setProperty("--swipe-amount-y", `${St.y}px`)
        }
    }, Ev && !d.jsx && Ze !== "loading" ? P.createElement("button", {
        "aria-label": R,
        "data-disabled": Ra,
        "data-close-button": !0,
        onClick: Ra || !or ? () => {}
        : () => {
            ln(),
            d.onDismiss == null || d.onDismiss.call(d, d)
        }
        ,
        className: Ot(H == null ? void 0 : H.closeButton, d == null || (r = d.classNames) == null ? void 0 : r.closeButton)
    }, (Id = U == null ? void 0 : U.close) != null ? Id : vb) : null, (Ze || d.icon || d.promise) && d.icon !== null && ((U == null ? void 0 : U[Ze]) !== null || d.icon) ? P.createElement("div", {
        "data-icon": "",
        className: Ot(H == null ? void 0 : H.icon, d == null || (s = d.classNames) == null ? void 0 : s.icon)
    }, d.promise || d.type === "loading" && !d.icon ? d.icon || _v() : null, d.type !== "loading" ? Av : null) : null, P.createElement("div", {
        "data-content": "",
        className: Ot(H == null ? void 0 : H.content, d == null || (i = d.classNames) == null ? void 0 : i.content)
    }, P.createElement("div", {
        "data-title": "",
        className: Ot(H == null ? void 0 : H.title, d == null || (o = d.classNames) == null ? void 0 : o.title)
    }, d.jsx ? d.jsx : typeof d.title == "function" ? d.title() : d.title), d.description ? P.createElement("div", {
        "data-description": "",
        className: Ot(Y, Cv, H == null ? void 0 : H.description, d == null || (a = d.classNames) == null ? void 0 : a.description)
    }, typeof d.description == "function" ? d.description() : d.description) : null), P.isValidElement(d.cancel) ? d.cancel : d.cancel && Ii(d.cancel) ? P.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: d.cancelButtonStyle || C,
        onClick: B => {
            Ii(d.cancel) && or && (d.cancel.onClick == null || d.cancel.onClick.call(d.cancel, B),
            ln())
        }
        ,
        className: Ot(H == null ? void 0 : H.cancelButton, d == null || (l = d.classNames) == null ? void 0 : l.cancelButton)
    }, d.cancel.label) : null, P.isValidElement(d.action) ? d.action : d.action && Ii(d.action) ? P.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: d.actionButtonStyle || D,
        onClick: B => {
            Ii(d.action) && (d.action.onClick == null || d.action.onClick.call(d.action, B),
            !B.defaultPrevented && ln())
        }
        ,
        className: Ot(H == null ? void 0 : H.actionButton, d == null || (u = d.classNames) == null ? void 0 : u.actionButton)
    }, d.action.label) : null)
}
;
function ih() {
    if (typeof window > "u" || typeof document > "u")
        return "ltr";
    const e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
function Ob(e, t) {
    const n = {};
    return [e, t].forEach( (r, s) => {
        const i = s === 1
          , o = i ? "--mobile-offset" : "--offset"
          , a = i ? Tb : Eb;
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
const Mb = P.forwardRef(function(t, n) {
    const {id: r, invert: s, position: i="bottom-right", hotkey: o=["altKey", "KeyT"], expand: a, closeButton: l, className: u, offset: f, mobileOffset: d, theme: h="light", richColors: y, duration: v, style: x, visibleToasts: w=Cb, toastOptions: p, dir: m=ih(), gap: g=Rb, icons: k, containerAriaLabel: j="Notifications"} = t
      , [E,S] = P.useState([])
      , C = P.useMemo( () => r ? E.filter(I => I.toasterId === r) : E.filter(I => !I.toasterId), [E, r])
      , D = P.useMemo( () => Array.from(new Set([i].concat(C.filter(I => I.position).map(I => I.position)))), [C, i])
      , [A,Y] = P.useState([])
      , [we,pe] = P.useState(!1)
      , [me,ut] = P.useState(!1)
      , [H,U] = P.useState(h !== "system" ? h : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      , R = P.useRef(null)
      , M = o.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , _ = P.useRef(null)
      , W = P.useRef(!1)
      , J = P.useCallback(I => {
        S($ => {
            var K;
            return (K = $.find(se => se.id === I.id)) != null && K.delete || We.dismiss(I.id),
            $.filter( ({id: se}) => se !== I.id)
        }
        )
    }
    , []);
    return P.useEffect( () => We.subscribe(I => {
        if (I.dismiss) {
            requestAnimationFrame( () => {
                S($ => $.map(K => K.id === I.id ? {
                    ...K,
                    delete: !0
                } : K))
            }
            );
            return
        }
        setTimeout( () => {
            ow.flushSync( () => {
                S($ => {
                    const K = $.findIndex(se => se.id === I.id);
                    return K !== -1 ? [...$.slice(0, K), {
                        ...$[K],
                        ...I
                    }, ...$.slice(K + 1)] : [I, ...$]
                }
                )
            }
            )
        }
        )
    }
    ), [E]),
    P.useEffect( () => {
        if (h !== "system") {
            U(h);
            return
        }
        if (h === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? U("dark") : U("light")),
        typeof window > "u")
            return;
        const I = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            I.addEventListener("change", ({matches: $}) => {
                U($ ? "dark" : "light")
            }
            )
        } catch {
            I.addListener( ({matches: K}) => {
                try {
                    U(K ? "dark" : "light")
                } catch (se) {
                    console.error(se)
                }
            }
            )
        }
    }
    , [h]),
    P.useEffect( () => {
        E.length <= 1 && pe(!1)
    }
    , [E]),
    P.useEffect( () => {
        const I = $ => {
            var K;
            if (o.every(F => $[F] || $.code === F)) {
                var ge;
                pe(!0),
                (ge = R.current) == null || ge.focus()
            }
            $.code === "Escape" && (document.activeElement === R.current || (K = R.current) != null && K.contains(document.activeElement)) && pe(!1)
        }
        ;
        return document.addEventListener("keydown", I),
        () => document.removeEventListener("keydown", I)
    }
    , [o]),
    P.useEffect( () => {
        if (R.current)
            return () => {
                _.current && (_.current.focus({
                    preventScroll: !0
                }),
                _.current = null,
                W.current = !1)
            }
    }
    , [R.current]),
    P.createElement("section", {
        ref: n,
        "aria-label": `${j} ${M}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, D.map( (I, $) => {
        var K;
        const [se,ge] = I.split("-");
        return C.length ? P.createElement("ol", {
            key: I,
            dir: m === "auto" ? ih() : m,
            tabIndex: -1,
            ref: R,
            className: u,
            "data-sonner-toaster": !0,
            "data-sonner-theme": H,
            "data-y-position": se,
            "data-x-position": ge,
            style: {
                "--front-toast-height": `${((K = A[0]) == null ? void 0 : K.height) || 0}px`,
                "--width": `${Pb}px`,
                "--gap": `${g}px`,
                ...x,
                ...Ob(f, d)
            },
            onBlur: F => {
                W.current && !F.currentTarget.contains(F.relatedTarget) && (W.current = !1,
                _.current && (_.current.focus({
                    preventScroll: !0
                }),
                _.current = null))
            }
            ,
            onFocus: F => {
                F.target instanceof HTMLElement && F.target.dataset.dismissible === "false" || W.current || (W.current = !0,
                _.current = F.relatedTarget)
            }
            ,
            onMouseEnter: () => pe(!0),
            onMouseMove: () => pe(!0),
            onMouseLeave: () => {
                me || pe(!1)
            }
            ,
            onDragEnd: () => pe(!1),
            onPointerDown: F => {
                F.target instanceof HTMLElement && F.target.dataset.dismissible === "false" || ut(!0)
            }
            ,
            onPointerUp: () => ut(!1)
        }, C.filter(F => !F.position && $ === 0 || F.position === I).map( (F, Je) => {
            var Ut, $t;
            return P.createElement(Db, {
                key: F.id,
                icons: k,
                index: Je,
                toast: F,
                defaultRichColors: y,
                duration: (Ut = p == null ? void 0 : p.duration) != null ? Ut : v,
                className: p == null ? void 0 : p.className,
                descriptionClassName: p == null ? void 0 : p.descriptionClassName,
                invert: s,
                visibleToasts: w,
                closeButton: ($t = p == null ? void 0 : p.closeButton) != null ? $t : l,
                interacting: me,
                position: I,
                style: p == null ? void 0 : p.style,
                unstyled: p == null ? void 0 : p.unstyled,
                classNames: p == null ? void 0 : p.classNames,
                cancelButtonStyle: p == null ? void 0 : p.cancelButtonStyle,
                actionButtonStyle: p == null ? void 0 : p.actionButtonStyle,
                closeButtonAriaLabel: p == null ? void 0 : p.closeButtonAriaLabel,
                removeToast: J,
                toasts: C.filter(Ht => Ht.position == F.position),
                heights: A.filter(Ht => Ht.position == F.position),
                setHeights: Y,
                expandByDefault: a,
                gap: g,
                expanded: we,
                swipeDirections: t.swipeDirections
            })
        }
        )) : null
    }
    ))
})
  , cg = b.createContext(void 0)
  , Ib = ({children: e}) => {
    const [t,n] = b.useState( () => {
        const s = localStorage.getItem("theme");
        return s ? s === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches
    }
    );
    b.useEffect( () => {
        const s = window.document.documentElement;
        t ? (s.classList.add("dark"),
        localStorage.setItem("theme", "dark")) : (s.classList.remove("dark"),
        localStorage.setItem("theme", "light"))
    }
    , [t]);
    const r = () => n(!t);
    return c.jsx(cg.Provider, {
        value: {
            isDark: t,
            toggleTheme: r
        },
        children: e
    })
}
  , dg = () => {
    const e = b.useContext(cg);
    if (e === void 0)
        throw new Error("useTheme must be used within a ThemeProvider");
    return e
}
  , fg = b.createContext(void 0)
  , Fb = ({children: e}) => {
    const [t,n] = b.useState({
        isAuthenticated: !1,
        token: null,
        user: null
    });
    b.useEffect( () => {
        const i = localStorage.getItem("token")
          , o = localStorage.getItem("user");
        i && o && n({
            isAuthenticated: !0,
            token: i,
            user: JSON.parse(o)
        })
    }
    , []);
    const r = (i, o) => {
        localStorage.setItem("token", i),
        localStorage.setItem("user", JSON.stringify(o)),
        n({
            isAuthenticated: !0,
            token: i,
            user: o
        })
    }
      , s = () => {
        localStorage.removeItem("token"),
        localStorage.removeItem("user"),
        n({
            isAuthenticated: !1,
            token: null,
            user: null
        })
    }
    ;
    return c.jsx(fg.Provider, {
        value: {
            ...t,
            login: r,
            logout: s
        },
        children: e
    })
}
  , fa = () => {
    const e = b.useContext(fg);
    if (e === void 0)
        throw new Error("useAuth must be used within an AuthProvider");
    return e
}
;
function hg(e, t) {
    return function() {
        return e.apply(t, arguments)
    }
}
const {toString: Vb} = Object.prototype
  , {getPrototypeOf: ha} = Object
  , {iterator: pa, toStringTag: pg} = Symbol
  , ma = (e => t => {
    const n = Vb.call(t);
    return e[n] || (e[n] = n.slice(8, -1).toLowerCase())
}
)(Object.create(null))
  , Lt = e => (e = e.toLowerCase(),
t => ma(t) === e)
  , ga = e => t => typeof t === e
  , {isArray: Zr} = Array
  , $r = ga("undefined");
function li(e) {
    return e !== null && !$r(e) && e.constructor !== null && !$r(e.constructor) && Qe(e.constructor.isBuffer) && e.constructor.isBuffer(e)
}
const mg = Lt("ArrayBuffer");
function Bb(e) {
    let t;
    return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && mg(e.buffer),
    t
}
const zb = ga("string")
  , Qe = ga("function")
  , gg = ga("number")
  , ui = e => e !== null && typeof e == "object"
  , Ub = e => e === !0 || e === !1
  , to = e => {
    if (ma(e) !== "object")
        return !1;
    const t = ha(e);
    return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(pg in e) && !(pa in e)
}
  , $b = e => {
    if (!ui(e) || li(e))
        return !1;
    try {
        return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype
    } catch {
        return !1
    }
}
  , Hb = Lt("Date")
  , Wb = Lt("File")
  , Kb = e => !!(e && typeof e.uri < "u")
  , qb = e => e && typeof e.getParts < "u"
  , Gb = Lt("Blob")
  , Yb = Lt("FileList")
  , Xb = e => ui(e) && Qe(e.pipe);
function Qb() {
    return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}
}
const oh = Qb()
  , ah = typeof oh.FormData < "u" ? oh.FormData : void 0
  , Jb = e => {
    if (!e)
        return !1;
    if (ah && e instanceof ah)
        return !0;
    const t = ha(e);
    if (!t || t === Object.prototype || !Qe(e.append))
        return !1;
    const n = ma(e);
    return n === "formdata" || n === "object" && Qe(e.toString) && e.toString() === "[object FormData]"
}
  , Zb = Lt("URLSearchParams")
  , [ek,tk,nk,rk] = ["ReadableStream", "Request", "Response", "Headers"].map(Lt)
  , sk = e => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function ci(e, t, {allOwnKeys: n=!1}={}) {
    if (e === null || typeof e > "u")
        return;
    let r, s;
    if (typeof e != "object" && (e = [e]),
    Zr(e))
        for (r = 0,
        s = e.length; r < s; r++)
            t.call(null, e[r], r, e);
    else {
        if (li(e))
            return;
        const i = n ? Object.getOwnPropertyNames(e) : Object.keys(e)
          , o = i.length;
        let a;
        for (r = 0; r < o; r++)
            a = i[r],
            t.call(null, e[a], a, e)
    }
}
function yg(e, t) {
    if (li(e))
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
  , vg = e => !$r(e) && e !== Wn;
function vu(...e) {
    const {caseless: t, skipUndefined: n} = vg(this) && this || {}
      , r = {}
      , s = (i, o) => {
        if (o === "__proto__" || o === "constructor" || o === "prototype")
            return;
        const a = t && yg(r, o) || o
          , l = xu(r, a) ? r[a] : void 0;
        to(l) && to(i) ? r[a] = vu(l, i) : to(i) ? r[a] = vu({}, i) : Zr(i) ? r[a] = i.slice() : (!n || !$r(i)) && (r[a] = i)
    }
    ;
    for (let i = 0, o = e.length; i < o; i++)
        e[i] && ci(e[i], s);
    return r
}
const ik = (e, t, n, {allOwnKeys: r}={}) => (ci(t, (s, i) => {
    n && Qe(s) ? Object.defineProperty(e, i, {
        __proto__: null,
        value: hg(s, n),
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
  , ok = e => (e.charCodeAt(0) === 65279 && (e = e.slice(1)),
e)
  , ak = (e, t, n, r) => {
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
  , lk = (e, t, n, r) => {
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
        e = n !== !1 && ha(e)
    } while (e && (!n || n(e, t)) && e !== Object.prototype);
    return t
}
  , uk = (e, t, n) => {
    e = String(e),
    (n === void 0 || n > e.length) && (n = e.length),
    n -= t.length;
    const r = e.indexOf(t, n);
    return r !== -1 && r === n
}
  , ck = e => {
    if (!e)
        return null;
    if (Zr(e))
        return e;
    let t = e.length;
    if (!gg(t))
        return null;
    const n = new Array(t);
    for (; t-- > 0; )
        n[t] = e[t];
    return n
}
  , dk = (e => t => e && t instanceof e)(typeof Uint8Array < "u" && ha(Uint8Array))
  , fk = (e, t) => {
    const r = (e && e[pa]).call(e);
    let s;
    for (; (s = r.next()) && !s.done; ) {
        const i = s.value;
        t.call(e, i[0], i[1])
    }
}
  , hk = (e, t) => {
    let n;
    const r = [];
    for (; (n = e.exec(t)) !== null; )
        r.push(n);
    return r
}
  , pk = Lt("HTMLFormElement")
  , mk = e => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, s) {
    return r.toUpperCase() + s
})
  , xu = ( ({hasOwnProperty: e}) => (t, n) => e.call(t, n))(Object.prototype)
  , gk = Lt("RegExp")
  , xg = (e, t) => {
    const n = Object.getOwnPropertyDescriptors(e)
      , r = {};
    ci(n, (s, i) => {
        let o;
        (o = t(s, i, e)) !== !1 && (r[i] = o || s)
    }
    ),
    Object.defineProperties(e, r)
}
  , yk = e => {
    xg(e, (t, n) => {
        if (Qe(e) && ["arguments", "caller", "callee"].includes(n))
            return !1;
        const r = e[n];
        if (Qe(r)) {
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
  , vk = (e, t) => {
    const n = {}
      , r = s => {
        s.forEach(i => {
            n[i] = !0
        }
        )
    }
    ;
    return Zr(e) ? r(e) : r(String(e).split(t)),
    n
}
  , xk = () => {}
  , wk = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function bk(e) {
    return !!(e && Qe(e.append) && e[pg] === "FormData" && e[pa])
}
const kk = e => {
    const t = new Array(10)
      , n = (r, s) => {
        if (ui(r)) {
            if (t.indexOf(r) >= 0)
                return;
            if (li(r))
                return r;
            if (!("toJSON"in r)) {
                t[s] = r;
                const i = Zr(r) ? [] : {};
                return ci(r, (o, a) => {
                    const l = n(o, s + 1);
                    !$r(l) && (i[a] = l)
                }
                ),
                t[s] = void 0,
                i
            }
        }
        return r
    }
    ;
    return n(e, 0)
}
  , Sk = Lt("AsyncFunction")
  , Nk = e => e && (ui(e) || Qe(e)) && Qe(e.then) && Qe(e.catch)
  , wg = ( (e, t) => e ? setImmediate : t ? ( (n, r) => (Wn.addEventListener("message", ({source: s, data: i}) => {
    s === Wn && i === n && r.length && r.shift()()
}
, !1),
s => {
    r.push(s),
    Wn.postMessage(n, "*")
}
))(`axios@${Math.random()}`, []) : n => setTimeout(n))(typeof setImmediate == "function", Qe(Wn.postMessage))
  , jk = typeof queueMicrotask < "u" ? queueMicrotask.bind(Wn) : typeof process < "u" && process.nextTick || wg
  , Ck = e => e != null && Qe(e[pa])
  , N = {
    isArray: Zr,
    isArrayBuffer: mg,
    isBuffer: li,
    isFormData: Jb,
    isArrayBufferView: Bb,
    isString: zb,
    isNumber: gg,
    isBoolean: Ub,
    isObject: ui,
    isPlainObject: to,
    isEmptyObject: $b,
    isReadableStream: ek,
    isRequest: tk,
    isResponse: nk,
    isHeaders: rk,
    isUndefined: $r,
    isDate: Hb,
    isFile: Wb,
    isReactNativeBlob: Kb,
    isReactNative: qb,
    isBlob: Gb,
    isRegExp: gk,
    isFunction: Qe,
    isStream: Xb,
    isURLSearchParams: Zb,
    isTypedArray: dk,
    isFileList: Yb,
    forEach: ci,
    merge: vu,
    extend: ik,
    trim: sk,
    stripBOM: ok,
    inherits: ak,
    toFlatObject: lk,
    kindOf: ma,
    kindOfTest: Lt,
    endsWith: uk,
    toArray: ck,
    forEachEntry: fk,
    matchAll: hk,
    isHTMLForm: pk,
    hasOwnProperty: xu,
    hasOwnProp: xu,
    reduceDescriptors: xg,
    freezeMethods: yk,
    toObjectSet: vk,
    toCamelCase: mk,
    noop: xk,
    toFiniteNumber: wk,
    findKey: yg,
    global: Wn,
    isContextDefined: vg,
    isSpecCompliantForm: bk,
    toJSONObject: kk,
    isAsyncFn: Sk,
    isThenable: Nk,
    setImmediate: wg,
    asap: jk,
    isIterable: Ck
}
  , Ek = N.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"])
  , Tk = e => {
    const t = {};
    let n, r, s;
    return e && e.split(`
`).forEach(function(o) {
        s = o.indexOf(":"),
        n = o.substring(0, s).trim().toLowerCase(),
        r = o.substring(s + 1).trim(),
        !(!n || t[n] && Ek[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r)
    }),
    t
}
  , lh = Symbol("internals")
  , Pk = /[^\x09\x20-\x7E\x80-\xFF]/g;
function Rk(e) {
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
function ds(e) {
    return e && String(e).trim().toLowerCase()
}
function _k(e) {
    return Rk(e.replace(Pk, ""))
}
function no(e) {
    return e === !1 || e == null ? e : N.isArray(e) ? e.map(no) : _k(String(e))
}
function Ak(e) {
    const t = Object.create(null)
      , n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let r;
    for (; r = n.exec(e); )
        t[r[1]] = r[2];
    return t
}
const Lk = e => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function sl(e, t, n, r, s) {
    if (N.isFunction(r))
        return r.call(this, t, n);
    if (s && (t = n),
    !!N.isString(t)) {
        if (N.isString(r))
            return t.indexOf(r) !== -1;
        if (N.isRegExp(r))
            return r.test(t)
    }
}
function Dk(e) {
    return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r)
}
function Ok(e, t) {
    const n = N.toCamelCase(" " + t);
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
let Ue = class {
    constructor(t) {
        t && this.set(t)
    }
    set(t, n, r) {
        const s = this;
        function i(a, l, u) {
            const f = ds(l);
            if (!f)
                throw new Error("header name must be a non-empty string");
            const d = N.findKey(s, f);
            (!d || s[d] === void 0 || u === !0 || u === void 0 && s[d] !== !1) && (s[d || l] = no(a))
        }
        const o = (a, l) => N.forEach(a, (u, f) => i(u, f, l));
        if (N.isPlainObject(t) || t instanceof this.constructor)
            o(t, n);
        else if (N.isString(t) && (t = t.trim()) && !Lk(t))
            o(Tk(t), n);
        else if (N.isObject(t) && N.isIterable(t)) {
            let a = {}, l, u;
            for (const f of t) {
                if (!N.isArray(f))
                    throw TypeError("Object iterator must return a key-value pair");
                a[u = f[0]] = (l = a[u]) ? N.isArray(l) ? [...l, f[1]] : [l, f[1]] : f[1]
            }
            o(a, n)
        } else
            t != null && i(n, t, r);
        return this
    }
    get(t, n) {
        if (t = ds(t),
        t) {
            const r = N.findKey(this, t);
            if (r) {
                const s = this[r];
                if (!n)
                    return s;
                if (n === !0)
                    return Ak(s);
                if (N.isFunction(n))
                    return n.call(this, s, r);
                if (N.isRegExp(n))
                    return n.exec(s);
                throw new TypeError("parser must be boolean|regexp|function")
            }
        }
    }
    has(t, n) {
        if (t = ds(t),
        t) {
            const r = N.findKey(this, t);
            return !!(r && this[r] !== void 0 && (!n || sl(this, this[r], r, n)))
        }
        return !1
    }
    delete(t, n) {
        const r = this;
        let s = !1;
        function i(o) {
            if (o = ds(o),
            o) {
                const a = N.findKey(r, o);
                a && (!n || sl(r, r[a], a, n)) && (delete r[a],
                s = !0)
            }
        }
        return N.isArray(t) ? t.forEach(i) : i(t),
        s
    }
    clear(t) {
        const n = Object.keys(this);
        let r = n.length
          , s = !1;
        for (; r--; ) {
            const i = n[r];
            (!t || sl(this, this[i], i, t, !0)) && (delete this[i],
            s = !0)
        }
        return s
    }
    normalize(t) {
        const n = this
          , r = {};
        return N.forEach(this, (s, i) => {
            const o = N.findKey(r, i);
            if (o) {
                n[o] = no(s),
                delete n[i];
                return
            }
            const a = t ? Dk(i) : String(i).trim();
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
        return N.forEach(this, (r, s) => {
            r != null && r !== !1 && (n[s] = t && N.isArray(r) ? r.join(", ") : r)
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
        const r = (this[lh] = this[lh] = {
            accessors: {}
        }).accessors
          , s = this.prototype;
        function i(o) {
            const a = ds(o);
            r[a] || (Ok(s, o),
            r[a] = !0)
        }
        return N.isArray(t) ? t.forEach(i) : i(t),
        this
    }
}
;
Ue.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
N.reduceDescriptors(Ue.prototype, ({value: e}, t) => {
    let n = t[0].toUpperCase() + t.slice(1);
    return {
        get: () => e,
        set(r) {
            this[n] = r
        }
    }
}
);
N.freezeMethods(Ue);
const Mk = "[REDACTED ****]";
function Ik(e) {
    if (N.hasOwnProp(e, "toJSON"))
        return !0;
    let t = Object.getPrototypeOf(e);
    for (; t && t !== Object.prototype; ) {
        if (N.hasOwnProp(t, "toJSON"))
            return !0;
        t = Object.getPrototypeOf(t)
    }
    return !1
}
function Fk(e, t) {
    const n = new Set(t.map(i => String(i).toLowerCase()))
      , r = []
      , s = i => {
        if (i === null || typeof i != "object" || N.isBuffer(i))
            return i;
        if (r.indexOf(i) !== -1)
            return;
        i instanceof Ue && (i = i.toJSON()),
        r.push(i);
        let o;
        if (N.isArray(i))
            o = [],
            i.forEach( (a, l) => {
                const u = s(a);
                N.isUndefined(u) || (o[l] = u)
            }
            );
        else {
            if (!N.isPlainObject(i) && Ik(i))
                return r.pop(),
                i;
            o = Object.create(null);
            for (const [a,l] of Object.entries(i)) {
                const u = n.has(a.toLowerCase()) ? Mk : s(l);
                N.isUndefined(u) || (o[a] = u)
            }
        }
        return r.pop(),
        o
    }
    ;
    return s(e)
}
let O = class bg extends Error {
    static from(t, n, r, s, i, o) {
        const a = new bg(t.message,n || t.code,r,s,i);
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
          , n = t && N.hasOwnProp(t, "redact") ? t.redact : void 0
          , r = N.isArray(n) && n.length > 0 ? Fk(t, n) : N.toJSONObject(t);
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
O.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
O.ERR_BAD_OPTION = "ERR_BAD_OPTION";
O.ECONNABORTED = "ECONNABORTED";
O.ETIMEDOUT = "ETIMEDOUT";
O.ECONNREFUSED = "ECONNREFUSED";
O.ERR_NETWORK = "ERR_NETWORK";
O.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
O.ERR_DEPRECATED = "ERR_DEPRECATED";
O.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
O.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
O.ERR_CANCELED = "ERR_CANCELED";
O.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
O.ERR_INVALID_URL = "ERR_INVALID_URL";
O.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const Vk = null;
function wu(e) {
    return N.isPlainObject(e) || N.isArray(e)
}
function kg(e) {
    return N.endsWith(e, "[]") ? e.slice(0, -2) : e
}
function il(e, t, n) {
    return e ? e.concat(t).map(function(s, i) {
        return s = kg(s),
        !n && i ? "[" + s + "]" : s
    }).join(n ? "." : "") : t
}
function Bk(e) {
    return N.isArray(e) && !e.some(wu)
}
const zk = N.toFlatObject(N, {}, null, function(t) {
    return /^is[A-Z]/.test(t)
});
function ya(e, t, n) {
    if (!N.isObject(e))
        throw new TypeError("target must be an object");
    t = t || new FormData,
    n = N.toFlatObject(n, {
        metaTokens: !0,
        dots: !1,
        indexes: !1
    }, !1, function(w, p) {
        return !N.isUndefined(p[w])
    });
    const r = n.metaTokens
      , s = n.visitor || d
      , i = n.dots
      , o = n.indexes
      , a = n.Blob || typeof Blob < "u" && Blob
      , l = n.maxDepth === void 0 ? 100 : n.maxDepth
      , u = a && N.isSpecCompliantForm(t);
    if (!N.isFunction(s))
        throw new TypeError("visitor must be a function");
    function f(x) {
        if (x === null)
            return "";
        if (N.isDate(x))
            return x.toISOString();
        if (N.isBoolean(x))
            return x.toString();
        if (!u && N.isBlob(x))
            throw new O("Blob is not supported. Use a Buffer instead.");
        return N.isArrayBuffer(x) || N.isTypedArray(x) ? u && typeof Blob == "function" ? new Blob([x]) : Buffer.from(x) : x
    }
    function d(x, w, p) {
        let m = x;
        if (N.isReactNative(t) && N.isReactNativeBlob(x))
            return t.append(il(p, w, i), f(x)),
            !1;
        if (x && !p && typeof x == "object") {
            if (N.endsWith(w, "{}"))
                w = r ? w : w.slice(0, -2),
                x = JSON.stringify(x);
            else if (N.isArray(x) && Bk(x) || (N.isFileList(x) || N.endsWith(w, "[]")) && (m = N.toArray(x)))
                return w = kg(w),
                m.forEach(function(k, j) {
                    !(N.isUndefined(k) || k === null) && t.append(o === !0 ? il([w], j, i) : o === null ? w : w + "[]", f(k))
                }),
                !1
        }
        return wu(x) ? !0 : (t.append(il(p, w, i), f(x)),
        !1)
    }
    const h = []
      , y = Object.assign(zk, {
        defaultVisitor: d,
        convertValue: f,
        isVisitable: wu
    });
    function v(x, w, p=0) {
        if (!N.isUndefined(x)) {
            if (p > l)
                throw new O("Object is too deeply nested (" + p + " levels). Max depth: " + l,O.ERR_FORM_DATA_DEPTH_EXCEEDED);
            if (h.indexOf(x) !== -1)
                throw Error("Circular reference detected in " + w.join("."));
            h.push(x),
            N.forEach(x, function(g, k) {
                (!(N.isUndefined(g) || g === null) && s.call(t, g, N.isString(k) ? k.trim() : k, w, y)) === !0 && v(g, w ? w.concat(k) : [k], p + 1)
            }),
            h.pop()
        }
    }
    if (!N.isObject(e))
        throw new TypeError("data must be an object");
    return v(e),
    t
}
function uh(e) {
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
function zc(e, t) {
    this._pairs = [],
    e && ya(e, this, t)
}
const Sg = zc.prototype;
Sg.append = function(t, n) {
    this._pairs.push([t, n])
}
;
Sg.toString = function(t) {
    const n = t ? function(r) {
        return t.call(this, r, uh)
    }
    : uh;
    return this._pairs.map(function(s) {
        return n(s[0]) + "=" + n(s[1])
    }, "").join("&")
}
;
function Uk(e) {
    return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+")
}
function Ng(e, t, n) {
    if (!t)
        return e;
    const r = n && n.encode || Uk
      , s = N.isFunction(n) ? {
        serialize: n
    } : n
      , i = s && s.serialize;
    let o;
    if (i ? o = i(t, s) : o = N.isURLSearchParams(t) ? t.toString() : new zc(t,s).toString(r),
    o) {
        const a = e.indexOf("#");
        a !== -1 && (e = e.slice(0, a)),
        e += (e.indexOf("?") === -1 ? "?" : "&") + o
    }
    return e
}
class ch {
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
        N.forEach(this.handlers, function(r) {
            r !== null && t(r)
        })
    }
}
const Uc = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
    legacyInterceptorReqResOrdering: !0
}
  , $k = typeof URLSearchParams < "u" ? URLSearchParams : zc
  , Hk = typeof FormData < "u" ? FormData : null
  , Wk = typeof Blob < "u" ? Blob : null
  , Kk = {
    isBrowser: !0,
    classes: {
        URLSearchParams: $k,
        FormData: Hk,
        Blob: Wk
    },
    protocols: ["http", "https", "file", "blob", "url", "data"]
}
  , $c = typeof window < "u" && typeof document < "u"
  , bu = typeof navigator == "object" && navigator || void 0
  , qk = $c && (!bu || ["ReactNative", "NativeScript", "NS"].indexOf(bu.product) < 0)
  , Gk = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function"
  , Yk = $c && window.location.href || "http://localhost"
  , Xk = Object.freeze(Object.defineProperty({
    __proto__: null,
    hasBrowserEnv: $c,
    hasStandardBrowserEnv: qk,
    hasStandardBrowserWebWorkerEnv: Gk,
    navigator: bu,
    origin: Yk
}, Symbol.toStringTag, {
    value: "Module"
}))
  , Me = {
    ...Xk,
    ...Kk
};
function Qk(e, t) {
    return ya(e, new Me.classes.URLSearchParams, {
        visitor: function(n, r, s, i) {
            return Me.isNode && N.isBuffer(n) ? (this.append(r, n.toString("base64")),
            !1) : i.defaultVisitor.apply(this, arguments)
        },
        ...t
    })
}
function Jk(e) {
    return N.matchAll(/\w+|\[(\w*)]/g, e).map(t => t[0] === "[]" ? "" : t[1] || t[0])
}
function Zk(e) {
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
function jg(e) {
    function t(n, r, s, i) {
        let o = n[i++];
        if (o === "__proto__")
            return !0;
        const a = Number.isFinite(+o)
          , l = i >= n.length;
        return o = !o && N.isArray(s) ? s.length : o,
        l ? (N.hasOwnProp(s, o) ? s[o] = N.isArray(s[o]) ? s[o].concat(r) : [s[o], r] : s[o] = r,
        !a) : ((!s[o] || !N.isObject(s[o])) && (s[o] = []),
        t(n, r, s[o], i) && N.isArray(s[o]) && (s[o] = Zk(s[o])),
        !a)
    }
    if (N.isFormData(e) && N.isFunction(e.entries)) {
        const n = {};
        return N.forEachEntry(e, (r, s) => {
            t(Jk(r), s, n, 0)
        }
        ),
        n
    }
    return null
}
const cr = (e, t) => e != null && N.hasOwnProp(e, t) ? e[t] : void 0;
function e2(e, t, n) {
    if (N.isString(e))
        try {
            return (t || JSON.parse)(e),
            N.trim(e)
        } catch (r) {
            if (r.name !== "SyntaxError")
                throw r
        }
    return (n || JSON.stringify)(e)
}
const di = {
    transitional: Uc,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [function(t, n) {
        const r = n.getContentType() || ""
          , s = r.indexOf("application/json") > -1
          , i = N.isObject(t);
        if (i && N.isHTMLForm(t) && (t = new FormData(t)),
        N.isFormData(t))
            return s ? JSON.stringify(jg(t)) : t;
        if (N.isArrayBuffer(t) || N.isBuffer(t) || N.isStream(t) || N.isFile(t) || N.isBlob(t) || N.isReadableStream(t))
            return t;
        if (N.isArrayBufferView(t))
            return t.buffer;
        if (N.isURLSearchParams(t))
            return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1),
            t.toString();
        let a;
        if (i) {
            const l = cr(this, "formSerializer");
            if (r.indexOf("application/x-www-form-urlencoded") > -1)
                return Qk(t, l).toString();
            if ((a = N.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
                const u = cr(this, "env")
                  , f = u && u.FormData;
                return ya(a ? {
                    "files[]": t
                } : t, f && new f, l)
            }
        }
        return i || s ? (n.setContentType("application/json", !1),
        e2(t)) : t
    }
    ],
    transformResponse: [function(t) {
        const n = cr(this, "transitional") || di.transitional
          , r = n && n.forcedJSONParsing
          , s = cr(this, "responseType")
          , i = s === "json";
        if (N.isResponse(t) || N.isReadableStream(t))
            return t;
        if (t && N.isString(t) && (r && !s || i)) {
            const a = !(n && n.silentJSONParsing) && i;
            try {
                return JSON.parse(t, cr(this, "parseReviver"))
            } catch (l) {
                if (a)
                    throw l.name === "SyntaxError" ? O.from(l, O.ERR_BAD_RESPONSE, this, null, cr(this, "response")) : l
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
        FormData: Me.classes.FormData,
        Blob: Me.classes.Blob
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
N.forEach(["delete", "get", "head", "post", "put", "patch", "query"], e => {
    di.headers[e] = {}
}
);
function ol(e, t) {
    const n = this || di
      , r = t || n
      , s = Ue.from(r.headers);
    let i = r.data;
    return N.forEach(e, function(a) {
        i = a.call(n, i, s.normalize(), t ? t.status : void 0)
    }),
    s.normalize(),
    i
}
function Cg(e) {
    return !!(e && e.__CANCEL__)
}
let fi = class extends O {
    constructor(t, n, r) {
        super(t ?? "canceled", O.ERR_CANCELED, n, r),
        this.name = "CanceledError",
        this.__CANCEL__ = !0
    }
}
;
function Eg(e, t, n) {
    const r = n.config.validateStatus;
    !n.status || !r || r(n.status) ? e(n) : t(new O("Request failed with status code " + n.status,n.status >= 400 && n.status < 500 ? O.ERR_BAD_REQUEST : O.ERR_BAD_RESPONSE,n.config,n.request,n))
}
function t2(e) {
    const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
    return t && t[1] || ""
}
function n2(e, t) {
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
function r2(e, t) {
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
const Oo = (e, t, n=3) => {
    let r = 0;
    const s = n2(50, 250);
    return r2(i => {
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
  , dh = (e, t) => {
    const n = e != null;
    return [r => t[0]({
        lengthComputable: n,
        total: e,
        loaded: r
    }), t[1]]
}
  , fh = e => (...t) => N.asap( () => e(...t))
  , s2 = Me.hasStandardBrowserEnv ? ( (e, t) => n => (n = new URL(n,Me.origin),
e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(new URL(Me.origin), Me.navigator && /(msie|trident)/i.test(Me.navigator.userAgent)) : () => !0
  , i2 = Me.hasStandardBrowserEnv ? {
    write(e, t, n, r, s, i, o) {
        if (typeof document > "u")
            return;
        const a = [`${e}=${encodeURIComponent(t)}`];
        N.isNumber(n) && a.push(`expires=${new Date(n).toUTCString()}`),
        N.isString(r) && a.push(`path=${r}`),
        N.isString(s) && a.push(`domain=${s}`),
        i === !0 && a.push("secure"),
        N.isString(o) && a.push(`SameSite=${o}`),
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
function o2(e) {
    return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)
}
function a2(e, t) {
    return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e
}
function Tg(e, t, n) {
    let r = !o2(t);
    return e && (r || n === !1) ? a2(e, t) : t
}
const hh = e => e instanceof Ue ? {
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
        return N.isPlainObject(u) && N.isPlainObject(f) ? N.merge.call({
            caseless: h
        }, u, f) : N.isPlainObject(f) ? N.merge({}, f) : N.isArray(f) ? f.slice() : f
    }
    function s(u, f, d, h) {
        if (N.isUndefined(f)) {
            if (!N.isUndefined(u))
                return r(void 0, u, d, h)
        } else
            return r(u, f, d, h)
    }
    function i(u, f) {
        if (!N.isUndefined(f))
            return r(void 0, f)
    }
    function o(u, f) {
        if (N.isUndefined(f)) {
            if (!N.isUndefined(u))
                return r(void 0, u)
        } else
            return r(void 0, f)
    }
    function a(u, f, d) {
        if (N.hasOwnProp(t, d))
            return r(u, f);
        if (N.hasOwnProp(e, d))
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
        headers: (u, f, d) => s(hh(u), hh(f), d, !0)
    };
    return N.forEach(Object.keys({
        ...e,
        ...t
    }), function(f) {
        if (f === "__proto__" || f === "constructor" || f === "prototype")
            return;
        const d = N.hasOwnProp(l, f) ? l[f] : s
          , h = N.hasOwnProp(e, f) ? e[f] : void 0
          , y = N.hasOwnProp(t, f) ? t[f] : void 0
          , v = d(h, y, f);
        N.isUndefined(v) && d !== a || (n[f] = v)
    }),
    n
}
const l2 = ["content-type", "content-length"];
function u2(e, t, n) {
    if (n !== "content-only") {
        e.set(t);
        return
    }
    Object.entries(t).forEach( ([r,s]) => {
        l2.includes(r.toLowerCase()) && e.set(r, s)
    }
    )
}
const c2 = e => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (t, n) => String.fromCharCode(parseInt(n, 16)))
  , Pg = e => {
    const t = nr({}, e)
      , n = h => N.hasOwnProp(t, h) ? t[h] : void 0
      , r = n("data");
    let s = n("withXSRFToken");
    const i = n("xsrfHeaderName")
      , o = n("xsrfCookieName");
    let a = n("headers");
    const l = n("auth")
      , u = n("baseURL")
      , f = n("allowAbsoluteUrls")
      , d = n("url");
    if (t.headers = a = Ue.from(a),
    t.url = Ng(Tg(u, d, f), e.params, e.paramsSerializer),
    l && a.set("Authorization", "Basic " + btoa((l.username || "") + ":" + (l.password ? c2(l.password) : ""))),
    N.isFormData(r) && (Me.hasStandardBrowserEnv || Me.hasStandardBrowserWebWorkerEnv ? a.setContentType(void 0) : N.isFunction(r.getHeaders) && u2(a, r.getHeaders(), n("formDataHeaderPolicy"))),
    Me.hasStandardBrowserEnv && (N.isFunction(s) && (s = s(t)),
    s === !0 || s == null && s2(t.url))) {
        const y = i && o && i2.read(o);
        y && a.set(i, y)
    }
    return t
}
  , d2 = typeof XMLHttpRequest < "u"
  , f2 = d2 && function(e) {
    return new Promise(function(n, r) {
        const s = Pg(e);
        let i = s.data;
        const o = Ue.from(s.headers).normalize();
        let {responseType: a, onUploadProgress: l, onDownloadProgress: u} = s, f, d, h, y, v;
        function x() {
            y && y(),
            v && v(),
            s.cancelToken && s.cancelToken.unsubscribe(f),
            s.signal && s.signal.removeEventListener("abort", f)
        }
        let w = new XMLHttpRequest;
        w.open(s.method.toUpperCase(), s.url, !0),
        w.timeout = s.timeout;
        function p() {
            if (!w)
                return;
            const g = Ue.from("getAllResponseHeaders"in w && w.getAllResponseHeaders())
              , j = {
                data: !a || a === "text" || a === "json" ? w.responseText : w.response,
                status: w.status,
                statusText: w.statusText,
                headers: g,
                config: e,
                request: w
            };
            Eg(function(S) {
                n(S),
                x()
            }, function(S) {
                r(S),
                x()
            }, j),
            w = null
        }
        "onloadend"in w ? w.onloadend = p : w.onreadystatechange = function() {
            !w || w.readyState !== 4 || w.status === 0 && !(w.responseURL && w.responseURL.startsWith("file:")) || setTimeout(p)
        }
        ,
        w.onabort = function() {
            w && (r(new O("Request aborted",O.ECONNABORTED,e,w)),
            x(),
            w = null)
        }
        ,
        w.onerror = function(k) {
            const j = k && k.message ? k.message : "Network Error"
              , E = new O(j,O.ERR_NETWORK,e,w);
            E.event = k || null,
            r(E),
            x(),
            w = null
        }
        ,
        w.ontimeout = function() {
            let k = s.timeout ? "timeout of " + s.timeout + "ms exceeded" : "timeout exceeded";
            const j = s.transitional || Uc;
            s.timeoutErrorMessage && (k = s.timeoutErrorMessage),
            r(new O(k,j.clarifyTimeoutError ? O.ETIMEDOUT : O.ECONNABORTED,e,w)),
            x(),
            w = null
        }
        ,
        i === void 0 && o.setContentType(null),
        "setRequestHeader"in w && N.forEach(o.toJSON(), function(k, j) {
            w.setRequestHeader(j, k)
        }),
        N.isUndefined(s.withCredentials) || (w.withCredentials = !!s.withCredentials),
        a && a !== "json" && (w.responseType = s.responseType),
        u && ([h,v] = Oo(u, !0),
        w.addEventListener("progress", h)),
        l && w.upload && ([d,y] = Oo(l),
        w.upload.addEventListener("progress", d),
        w.upload.addEventListener("loadend", y)),
        (s.cancelToken || s.signal) && (f = g => {
            w && (r(!g || g.type ? new fi(null,e,w) : g),
            w.abort(),
            x(),
            w = null)
        }
        ,
        s.cancelToken && s.cancelToken.subscribe(f),
        s.signal && (s.signal.aborted ? f() : s.signal.addEventListener("abort", f)));
        const m = t2(s.url);
        if (m && !Me.protocols.includes(m)) {
            r(new O("Unsupported protocol " + m + ":",O.ERR_BAD_REQUEST,e));
            return
        }
        w.send(i || null)
    }
    )
}
  , h2 = (e, t) => {
    const {length: n} = e = e ? e.filter(Boolean) : [];
    if (t || n) {
        let r = new AbortController, s;
        const i = function(u) {
            if (!s) {
                s = !0,
                a();
                const f = u instanceof Error ? u : this.reason;
                r.abort(f instanceof O ? f : new fi(f instanceof Error ? f.message : f))
            }
        };
        let o = t && setTimeout( () => {
            o = null,
            i(new O(`timeout of ${t}ms exceeded`,O.ETIMEDOUT))
        }
        , t);
        const a = () => {
            e && (o && clearTimeout(o),
            o = null,
            e.forEach(u => {
                u.unsubscribe ? u.unsubscribe(i) : u.removeEventListener("abort", i)
            }
            ),
            e = null)
        }
        ;
        e.forEach(u => u.addEventListener("abort", i));
        const {signal: l} = r;
        return l.unsubscribe = () => N.asap(a),
        l
    }
}
  , p2 = function*(e, t) {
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
  , m2 = async function*(e, t) {
    for await(const n of g2(e))
        yield*p2(n, t)
}
  , g2 = async function*(e) {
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
  , ph = (e, t, n, r) => {
    const s = m2(e, t);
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
function y2(e) {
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
                const v = r.charCodeAt(y + 1)
                  , x = r.charCodeAt(y + 2);
                (v >= 48 && v <= 57 || v >= 65 && v <= 70 || v >= 97 && v <= 102) && (x >= 48 && x <= 57 || x >= 65 && x <= 70 || x >= 97 && x <= 102) && (o -= 2,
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
const Hc = "1.16.0"
  , mh = 64 * 1024
  , {isFunction: Fi} = N
  , gh = (e, ...t) => {
    try {
        return !!e(...t)
    } catch {
        return !1
    }
}
  , v2 = e => {
    const t = N.global ?? globalThis
      , {ReadableStream: n, TextEncoder: r} = t;
    e = N.merge.call({
        skipUndefined: !0
    }, {
        Request: t.Request,
        Response: t.Response
    }, e);
    const {fetch: s, Request: i, Response: o} = e
      , a = s ? Fi(s) : typeof fetch == "function"
      , l = Fi(i)
      , u = Fi(o);
    if (!a)
        return !1;
    const f = a && Fi(n)
      , d = a && (typeof r == "function" ? (p => m => p.encode(m))(new r) : async p => new Uint8Array(await new i(p).arrayBuffer()))
      , h = l && f && gh( () => {
        let p = !1;
        const m = new i(Me.origin,{
            body: new n,
            method: "POST",
            get duplex() {
                return p = !0,
                "half"
            }
        })
          , g = m.headers.has("Content-Type");
        return m.body != null && m.body.cancel(),
        p && !g
    }
    )
      , y = u && f && gh( () => N.isReadableStream(new o("").body))
      , v = {
        stream: y && (p => p.body)
    };
    a && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach(p => {
        !v[p] && (v[p] = (m, g) => {
            let k = m && m[p];
            if (k)
                return k.call(m);
            throw new O(`Response type '${p}' is not supported`,O.ERR_NOT_SUPPORT,g)
        }
        )
    }
    );
    const x = async p => {
        if (p == null)
            return 0;
        if (N.isBlob(p))
            return p.size;
        if (N.isSpecCompliantForm(p))
            return (await new i(Me.origin,{
                method: "POST",
                body: p
            }).arrayBuffer()).byteLength;
        if (N.isArrayBufferView(p) || N.isArrayBuffer(p))
            return p.byteLength;
        if (N.isURLSearchParams(p) && (p = p + ""),
        N.isString(p))
            return (await d(p)).byteLength
    }
      , w = async (p, m) => {
        const g = N.toFiniteNumber(p.getContentLength());
        return g ?? x(m)
    }
    ;
    return async p => {
        let {url: m, method: g, data: k, signal: j, cancelToken: E, timeout: S, onDownloadProgress: C, onUploadProgress: D, responseType: A, headers: Y, withCredentials: we="same-origin", fetchOptions: pe, maxContentLength: me, maxBodyLength: ut} = Pg(p);
        const H = N.isNumber(me) && me > -1
          , U = N.isNumber(ut) && ut > -1;
        let R = s || fetch;
        A = A ? (A + "").toLowerCase() : "text";
        let M = h2([j, E && E.toAbortSignal()], S)
          , _ = null;
        const W = M && M.unsubscribe && ( () => {
            M.unsubscribe()
        }
        );
        let J;
        try {
            if (H && typeof m == "string" && m.startsWith("data:") && y2(m) > me)
                throw new O("maxContentLength size of " + me + " exceeded",O.ERR_BAD_RESPONSE,p,_);
            if (U && g !== "get" && g !== "head") {
                const F = await w(Y, k);
                if (typeof F == "number" && isFinite(F) && F > ut)
                    throw new O("Request body larger than maxBodyLength limit",O.ERR_BAD_REQUEST,p,_)
            }
            if (D && h && g !== "get" && g !== "head" && (J = await w(Y, k)) !== 0) {
                let F = new i(m,{
                    method: "POST",
                    body: k,
                    duplex: "half"
                }), Je;
                if (N.isFormData(k) && (Je = F.headers.get("content-type")) && Y.setContentType(Je),
                F.body) {
                    const [Ut,$t] = dh(J, Oo(fh(D)));
                    k = ph(F.body, mh, Ut, $t)
                }
            }
            N.isString(we) || (we = we ? "include" : "omit");
            const I = l && "credentials"in i.prototype;
            if (N.isFormData(k)) {
                const F = Y.getContentType();
                F && /^multipart\/form-data/i.test(F) && !/boundary=/i.test(F) && Y.delete("content-type")
            }
            Y.set("User-Agent", "axios/" + Hc, !1);
            const $ = {
                ...pe,
                signal: M,
                method: g.toUpperCase(),
                headers: Y.normalize().toJSON(),
                body: k,
                duplex: "half",
                credentials: I ? we : void 0
            };
            _ = l && new i(m,$);
            let K = await (l ? R(_, pe) : R(m, $));
            if (H) {
                const F = N.toFiniteNumber(K.headers.get("content-length"));
                if (F != null && F > me)
                    throw new O("maxContentLength size of " + me + " exceeded",O.ERR_BAD_RESPONSE,p,_)
            }
            const se = y && (A === "stream" || A === "response");
            if (y && K.body && (C || H || se && W)) {
                const F = {};
                ["status", "statusText", "headers"].forEach(Wt => {
                    F[Wt] = K[Wt]
                }
                );
                const Je = N.toFiniteNumber(K.headers.get("content-length"))
                  , [Ut,$t] = C && dh(Je, Oo(fh(C), !0)) || [];
                let Ht = 0;
                const Ta = Wt => {
                    if (H && (Ht = Wt,
                    Ht > me))
                        throw new O("maxContentLength size of " + me + " exceeded",O.ERR_BAD_RESPONSE,p,_);
                    Ut && Ut(Wt)
                }
                ;
                K = new o(ph(K.body, mh, Ta, () => {
                    $t && $t(),
                    W && W()
                }
                ),F)
            }
            A = A || "text";
            let ge = await v[N.findKey(v, A) || "text"](K, p);
            if (H && !y && !se) {
                let F;
                if (ge != null && (typeof ge.byteLength == "number" ? F = ge.byteLength : typeof ge.size == "number" ? F = ge.size : typeof ge == "string" && (F = typeof r == "function" ? new r().encode(ge).byteLength : ge.length)),
                typeof F == "number" && F > me)
                    throw new O("maxContentLength size of " + me + " exceeded",O.ERR_BAD_RESPONSE,p,_)
            }
            return !se && W && W(),
            await new Promise( (F, Je) => {
                Eg(F, Je, {
                    data: ge,
                    headers: Ue.from(K.headers),
                    status: K.status,
                    statusText: K.statusText,
                    config: p,
                    request: _
                })
            }
            )
        } catch (I) {
            if (W && W(),
            M && M.aborted && M.reason instanceof O) {
                const $ = M.reason;
                throw $.config = p,
                _ && ($.request = _),
                I !== $ && ($.cause = I),
                $
            }
            throw I && I.name === "TypeError" && /Load failed|fetch/i.test(I.message) ? Object.assign(new O("Network Error",O.ERR_NETWORK,p,_,I && I.response), {
                cause: I.cause || I
            }) : O.from(I, I && I.code, p, _, I && I.response)
        }
    }
}
  , x2 = new Map
  , Rg = e => {
    let t = e && e.env || {};
    const {fetch: n, Request: r, Response: s} = t
      , i = [r, s, n];
    let o = i.length, a = o, l, u, f = x2;
    for (; a--; )
        l = i[a],
        u = f.get(l),
        u === void 0 && f.set(l, u = a ? new Map : v2(t)),
        f = u;
    return u
}
;
Rg();
const Wc = {
    http: Vk,
    xhr: f2,
    fetch: {
        get: Rg
    }
};
N.forEach(Wc, (e, t) => {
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
const yh = e => `- ${e}`
  , w2 = e => N.isFunction(e) || e === null || e === !1;
function b2(e, t) {
    e = N.isArray(e) ? e : [e];
    const {length: n} = e;
    let r, s;
    const i = {};
    for (let o = 0; o < n; o++) {
        r = e[o];
        let a;
        if (s = r,
        !w2(r) && (s = Wc[(a = String(r)).toLowerCase()],
        s === void 0))
            throw new O(`Unknown adapter '${a}'`);
        if (s && (N.isFunction(s) || (s = s.get(t))))
            break;
        i[a || "#" + o] = s
    }
    if (!s) {
        const o = Object.entries(i).map( ([l,u]) => `adapter ${l} ` + (u === !1 ? "is not supported by the environment" : "is not available in the build"));
        let a = n ? o.length > 1 ? `since :
` + o.map(yh).join(`
`) : " " + yh(o[0]) : "as no adapter specified";
        throw new O("There is no suitable adapter to dispatch the request " + a,"ERR_NOT_SUPPORT")
    }
    return s
}
const _g = {
    getAdapter: b2,
    adapters: Wc
};
function al(e) {
    if (e.cancelToken && e.cancelToken.throwIfRequested(),
    e.signal && e.signal.aborted)
        throw new fi(null,e)
}
function vh(e) {
    return al(e),
    e.headers = Ue.from(e.headers),
    e.data = ol.call(e, e.transformRequest),
    ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1),
    _g.getAdapter(e.adapter || di.adapter, e)(e).then(function(r) {
        al(e),
        e.response = r;
        try {
            r.data = ol.call(e, e.transformResponse, r)
        } finally {
            delete e.response
        }
        return r.headers = Ue.from(r.headers),
        r
    }, function(r) {
        if (!Cg(r) && (al(e),
        r && r.response)) {
            e.response = r.response;
            try {
                r.response.data = ol.call(e, e.transformResponse, r.response)
            } finally {
                delete e.response
            }
            r.response.headers = Ue.from(r.response.headers)
        }
        return Promise.reject(r)
    })
}
const va = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach( (e, t) => {
    va[e] = function(r) {
        return typeof r === e || "a" + (t < 1 ? "n " : " ") + e
    }
}
);
const xh = {};
va.transitional = function(t, n, r) {
    function s(i, o) {
        return "[Axios v" + Hc + "] Transitional option '" + i + "'" + o + (r ? ". " + r : "")
    }
    return (i, o, a) => {
        if (t === !1)
            throw new O(s(o, " has been removed" + (n ? " in " + n : "")),O.ERR_DEPRECATED);
        return n && !xh[o] && (xh[o] = !0,
        console.warn(s(o, " has been deprecated since v" + n + " and will be removed in the near future"))),
        t ? t(i, o, a) : !0
    }
}
;
va.spelling = function(t) {
    return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`),
    !0)
}
;
function k2(e, t, n) {
    if (typeof e != "object")
        throw new O("options must be an object",O.ERR_BAD_OPTION_VALUE);
    const r = Object.keys(e);
    let s = r.length;
    for (; s-- > 0; ) {
        const i = r[s]
          , o = Object.prototype.hasOwnProperty.call(t, i) ? t[i] : void 0;
        if (o) {
            const a = e[i]
              , l = a === void 0 || o(a, i, e);
            if (l !== !0)
                throw new O("option " + i + " must be " + l,O.ERR_BAD_OPTION_VALUE);
            continue
        }
        if (n !== !0)
            throw new O("Unknown option " + i,O.ERR_BAD_OPTION)
    }
}
const ro = {
    assertOptions: k2,
    validators: va
}
  , dt = ro.validators;
let Yn = class {
    constructor(t) {
        this.defaults = t || {},
        this.interceptors = {
            request: new ch,
            response: new ch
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
            silentJSONParsing: dt.transitional(dt.boolean),
            forcedJSONParsing: dt.transitional(dt.boolean),
            clarifyTimeoutError: dt.transitional(dt.boolean),
            legacyInterceptorReqResOrdering: dt.transitional(dt.boolean)
        }, !1),
        s != null && (N.isFunction(s) ? n.paramsSerializer = {
            serialize: s
        } : ro.assertOptions(s, {
            encode: dt.function,
            serialize: dt.function
        }, !0)),
        n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0),
        ro.assertOptions(n, {
            baseUrl: dt.spelling("baseURL"),
            withXsrfToken: dt.spelling("withXSRFToken")
        }, !0),
        n.method = (n.method || this.defaults.method || "get").toLowerCase();
        let o = i && N.merge(i.common, i[n.method]);
        i && N.forEach(["delete", "get", "head", "post", "put", "patch", "query", "common"], v => {
            delete i[v]
        }
        ),
        n.headers = Ue.concat(o, i);
        const a = [];
        let l = !0;
        this.interceptors.request.forEach(function(x) {
            if (typeof x.runWhen == "function" && x.runWhen(n) === !1)
                return;
            l = l && x.synchronous;
            const w = n.transitional || Uc;
            w && w.legacyInterceptorReqResOrdering ? a.unshift(x.fulfilled, x.rejected) : a.push(x.fulfilled, x.rejected)
        });
        const u = [];
        this.interceptors.response.forEach(function(x) {
            u.push(x.fulfilled, x.rejected)
        });
        let f, d = 0, h;
        if (!l) {
            const v = [vh.bind(this), void 0];
            for (v.unshift(...a),
            v.push(...u),
            h = v.length,
            f = Promise.resolve(n); d < h; )
                f = f.then(v[d++], v[d++]);
            return f
        }
        h = a.length;
        let y = n;
        for (; d < h; ) {
            const v = a[d++]
              , x = a[d++];
            try {
                y = v(y)
            } catch (w) {
                x.call(this, w);
                break
            }
        }
        try {
            f = vh.call(this, y)
        } catch (v) {
            return Promise.reject(v)
        }
        for (d = 0,
        h = u.length; d < h; )
            f = f.then(u[d++], u[d++]);
        return f
    }
    getUri(t) {
        t = nr(this.defaults, t);
        const n = Tg(t.baseURL, t.url, t.allowAbsoluteUrls);
        return Ng(n, t.params, t.paramsSerializer)
    }
}
;
N.forEach(["delete", "get", "head", "options"], function(t) {
    Yn.prototype[t] = function(n, r) {
        return this.request(nr(r || {}, {
            method: t,
            url: n,
            data: (r || {}).data
        }))
    }
});
N.forEach(["post", "put", "patch", "query"], function(t) {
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
    Yn.prototype[t] = n(),
    t !== "query" && (Yn.prototype[t + "Form"] = n(!0))
});
let S2 = class Ag {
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
            r.reason || (r.reason = new fi(i,o,a),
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
            token: new Ag(function(s) {
                t = s
            }
            ),
            cancel: t
        }
    }
}
;
function N2(e) {
    return function(n) {
        return e.apply(null, n)
    }
}
function j2(e) {
    return N.isObject(e) && e.isAxiosError === !0
}
const ku = {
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
Object.entries(ku).forEach( ([e,t]) => {
    ku[t] = e
}
);
function Lg(e) {
    const t = new Yn(e)
      , n = hg(Yn.prototype.request, t);
    return N.extend(n, Yn.prototype, t, {
        allOwnKeys: !0
    }),
    N.extend(n, t, null, {
        allOwnKeys: !0
    }),
    n.create = function(s) {
        return Lg(nr(e, s))
    }
    ,
    n
}
const he = Lg(di);
he.Axios = Yn;
he.CanceledError = fi;
he.CancelToken = S2;
he.isCancel = Cg;
he.VERSION = Hc;
he.toFormData = ya;
he.AxiosError = O;
he.Cancel = he.CanceledError;
he.all = function(t) {
    return Promise.all(t)
}
;
he.spread = N2;
he.isAxiosError = j2;
he.mergeConfig = nr;
he.AxiosHeaders = Ue;
he.formToJSON = e => jg(N.isHTMLForm(e) ? new FormData(e) : e);
he.getAdapter = _g.getAdapter;
he.HttpStatusCode = ku;
he.default = he;
const {Axios: eP, AxiosError: tP, CanceledError: nP, isCancel: rP, CancelToken: sP, VERSION: iP, all: oP, Cancel: aP, isAxiosError: lP, spread: uP, toFormData: cP, AxiosHeaders: dP, HttpStatusCode: fP, formToJSON: hP, getAdapter: pP, mergeConfig: mP, create: gP} = he
  , Ie = he.create({
    baseURL: "http://127.0.0.1:8000/api",
    headers: {
        "Content-Type": "application/json"
    }
});
Ie.interceptors.request.use(e => {
    const t = localStorage.getItem("access_token");
    return t && (e.headers.Authorization = `Bearer ${t}`),
    e
}
);
const so = {
    getProjects: async () => (await Ie.get("/projects/")).data,
    createProject: async e => (await R2.post("/projects/", e, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })).data,
    updateProject: async (e, t) => (await Ie.put(`/projects/${e}/`, t, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })).data,
    deleteProject: async e => {
        await Ie.delete(`/projects/${e}/`)
    }
}
  , C2 = {
    getCategories: async () => (await Ie.get("/categories/")).data,
    createCategory: async e => (await Ie.post("/categories/", e)).data,
    updateCategory: async (e, t) => (await Ie.put(`/categories/${e}/`, t)).data,
    deleteCategory: async e => {
        await Ie.delete(`/categories/${e}/`)
    }
}
  , E2 = {
    getSkills: async () => (await Ie.get("/skills/")).data,
    createSkill: async e => (await Ie.post("/skills/", e)).data,
    updateSkill: async (e, t) => (await Ie.put(`/skills/${e}/`, t)).data,
    deleteSkill: async e => {
        await Ie.delete(`/skills/${e}/`)
    }
}
  , T2 = {
    getContent: async () => (await Ie.get("/content/")).data,
    updateContent: async e => (await Ie.put("/content/", e)).data
}
  , P2 = {
    login: async e => {
        const t = await Ie.post("/user_auth/", e)
          , {token: n, user: r} = t.data;
        return localStorage.setItem("token", n),
        {
            token: n,
            user: r
        }
    }
    ,
    logout: () => {
        localStorage.removeItem("token")
    }
    ,
    changePassword: async e => (await Ie.put("/auth/change-password/", e)).data
}
  , R2 = he.create({
    baseURL: "http://127.0.0.1:8000/api"
})
  , yt = {
    projects: so,
    categories: C2,
    skills: E2,
    content: T2,
    auth: P2
}
  , Dg = b.createContext(void 0)
  , _2 = ({children: e}) => {
    const [t,n] = b.useState([])
      , [r,s] = b.useState([])
      , [i,o] = b.useState([])
      , [a,l] = b.useState(null)
      , [u,f] = b.useState(!0)
      , [d,h] = b.useState(null)
      , y = b.useCallback(async () => {
        f(!0),
        h(null);
        try {
            let v = []
              , x = []
              , w = []
              , p = null;
            try {
                v = await yt.projects.getProjects()
            } catch (g) {
                console.error("Failed to fetch projects:", g)
            }
            try {
                x = await yt.categories.getCategories()
            } catch (g) {
                console.error("Failed to fetch categories:", g)
            }
            try {
                w = await yt.skills.getSkills()
            } catch (g) {
                console.error("Failed to fetch skills:", g)
            }
            try {
                p = await yt.content.getContent()
            } catch (g) {
                console.error("Failed to fetch content:", g)
            }
            const m = new Map(x.map(g => [g.id, g.name]));
            n(v.map(g => ({
                ...g,
                tech_stack: Array.isArray(g.tech_stack) ? g.tech_stack : typeof g.tech_stack == "string" ? JSON.parse(g.tech_stack) : [],
                categoryName: m.get(g.category)
            }))),
            o(w.map(g => ({
                ...g,
                categoryName: m.get(g.category)
            }))),
            s(x),
            l(p)
        } catch (v) {
            h("Failed to load data. Please try again later."),
            console.error(v)
        } finally {
            f(!1)
        }
    }
    , []);
    return b.useEffect( () => {
        y()
    }
    , [y]),
    c.jsx(Dg.Provider, {
        value: {
            projects: t,
            categories: r,
            skills: i,
            content: a,
            isLoading: u,
            error: d,
            refreshData: y
        },
        children: e
    })
}
  , bt = () => {
    const e = b.useContext(Dg);
    if (e === void 0)
        throw new Error("useData must be used within a DataProvider");
    return e
}
;
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A2 = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , L2 = e => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (t, n, r) => r ? r.toUpperCase() : n.toLowerCase())
  , wh = e => {
    const t = L2(e);
    return t.charAt(0).toUpperCase() + t.slice(1)
}
  , Og = (...e) => e.filter( (t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim()
  , D2 = e => {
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
var O2 = {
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
const M2 = b.forwardRef( ({color: e="currentColor", size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: s="", children: i, iconNode: o, ...a}, l) => b.createElement("svg", {
    ref: l,
    ...O2,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: Og("lucide", s),
    ...!i && !D2(a) && {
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
const z = (e, t) => {
    const n = b.forwardRef( ({className: r, ...s}, i) => b.createElement(M2, {
        ref: i,
        iconNode: t,
        className: Og(`lucide-${A2(wh(e))}`, `lucide-${e}`, r),
        ...s
    }));
    return n.displayName = wh(e),
    n
}
;
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const I2 = [["path", {
    d: "m12 19-7-7 7-7",
    key: "1l729n"
}], ["path", {
    d: "M19 12H5",
    key: "x3x0zl"
}]]
  , F2 = z("arrow-left", I2);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const V2 = [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}], ["path", {
    d: "m12 5 7 7-7 7",
    key: "xquz4c"
}]]
  , Mg = z("arrow-right", V2);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B2 = [["path", {
    d: "M7 7h10v10",
    key: "1tivn9"
}], ["path", {
    d: "M7 17 17 7",
    key: "1vkiza"
}]]
  , z2 = z("arrow-up-right", B2);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U2 = [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["polygon", {
    points: "10 8 16 12 10 16 10 8",
    key: "1cimsy"
}]]
  , Su = z("circle-play", U2);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $2 = [["path", {
    d: "M12 13v8",
    key: "1l5pq0"
}], ["path", {
    d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",
    key: "1pljnt"
}], ["path", {
    d: "m8 17 4-4 4 4",
    key: "1quai1"
}]]
  , H2 = z("cloud-upload", $2);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const W2 = [["path", {
    d: "M15 3h6v6",
    key: "1q9fwt"
}], ["path", {
    d: "M10 14 21 3",
    key: "gplh6r"
}], ["path", {
    d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
    key: "a6xqqp"
}]]
  , Nu = z("external-link", W2);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const K2 = [["path", {
    d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
    key: "1jg4f8"
}]]
  , q2 = z("facebook", K2);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const G2 = [["path", {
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
  , Y2 = z("file-text", G2);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const X2 = [["path", {
    d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",
    key: "1fr9dc"
}], ["path", {
    d: "M8 10v4",
    key: "tgpxqk"
}], ["path", {
    d: "M12 10v2",
    key: "hh53o1"
}], ["path", {
    d: "M16 10v6",
    key: "1d6xys"
}]]
  , Ig = z("folder-kanban", X2);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q2 = [["path", {
    d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
    key: "sc7q7i"
}]]
  , J2 = z("funnel", Q2);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Z2 = [["path", {
    d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
    key: "tonef"
}], ["path", {
    d: "M9 18c-4.51 2-5-2-7-2",
    key: "9comsn"
}]]
  , Mo = z("github", Z2);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eS = [["circle", {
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
  , Fg = z("globe", eS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tS = [["path", {
    d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
    key: "j76jl0"
}], ["path", {
    d: "M22 10v6",
    key: "1lu8f3"
}], ["path", {
    d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5",
    key: "1r8lef"
}]]
  , nS = z("graduation-cap", tS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rS = [["path", {
    d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
    key: "c3ymky"
}], ["path", {
    d: "M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66",
    key: "4oyue0"
}], ["path", {
    d: "m18 15-2-2",
    key: "60u0ii"
}], ["path", {
    d: "m15 18-2-2",
    key: "6p76be"
}]]
  , sS = z("heart-handshake", rS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const iS = [["rect", {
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
  , oS = z("instagram", iS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const aS = [["path", {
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
  , Vg = z("key", aS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lS = [["rect", {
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
  , uS = z("layout-dashboard", lS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cS = [["path", {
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
  , dS = z("linkedin", cS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fS = [["path", {
    d: "M21 12a9 9 0 1 1-6.219-8.56",
    key: "13zald"
}]]
  , hS = z("loader-circle", fS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pS = [["rect", {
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
  , mS = z("lock", pS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gS = [["path", {
    d: "m16 17 5-5-5-5",
    key: "1bji2h"
}], ["path", {
    d: "M21 12H9",
    key: "dn1m92"
}], ["path", {
    d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
    key: "1uf3rs"
}]]
  , yS = z("log-out", gS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vS = [["path", {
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
  , xS = z("mail", vS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wS = [["path", {
    d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
    key: "1r0f0z"
}], ["circle", {
    cx: "12",
    cy: "10",
    r: "3",
    key: "ilqhr7"
}]]
  , bS = z("map-pin", wS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kS = [["path", {
    d: "M4 12h16",
    key: "1lakjw"
}], ["path", {
    d: "M4 18h16",
    key: "19g7jn"
}], ["path", {
    d: "M4 6h16",
    key: "1o0s65"
}]]
  , Bg = z("menu", kS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const SS = [["path", {
    d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
    key: "a7tn18"
}]]
  , ju = z("moon", SS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const NS = [["path", {
    d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
    key: "1a8usu"
}]]
  , Kc = z("pen", NS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jS = [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}], ["path", {
    d: "M12 5v14",
    key: "s699le"
}]]
  , qc = z("plus", jS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const CS = [["path", {
    d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
    key: "1c8476"
}], ["path", {
    d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
    key: "1ydtos"
}], ["path", {
    d: "M7 3v4a1 1 0 0 0 1 1h7",
    key: "t51u73"
}]]
  , ES = z("save", CS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const TS = [["path", {
    d: "m21 21-4.34-4.34",
    key: "14j7rj"
}], ["circle", {
    cx: "11",
    cy: "11",
    r: "8",
    key: "4ej97u"
}]]
  , PS = z("search", TS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const RS = [["path", {
    d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
    key: "1ffxy3"
}], ["path", {
    d: "m21.854 2.147-10.94 10.939",
    key: "12cjpa"
}]]
  , _S = z("send", RS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const AS = [["circle", {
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
  , Cu = z("sun", AS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const LS = [["path", {
    d: "m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19",
    key: "1cbfv1"
}], ["path", {
    d: "M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z",
    key: "135mg7"
}], ["circle", {
    cx: "6.5",
    cy: "9.5",
    r: ".5",
    fill: "currentColor",
    key: "5pm5xn"
}]]
  , zg = z("tags", LS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const DS = [["path", {
    d: "M3 6h18",
    key: "d0wm0j"
}], ["path", {
    d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",
    key: "4alrt4"
}], ["path", {
    d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",
    key: "v07s0e"
}], ["line", {
    x1: "10",
    x2: "10",
    y1: "11",
    y2: "17",
    key: "1uufr5"
}], ["line", {
    x1: "14",
    x2: "14",
    y1: "11",
    y2: "17",
    key: "xtxkd"
}]]
  , Gc = z("trash-2", DS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const OS = [["path", {
    d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
    key: "wmoenq"
}], ["path", {
    d: "M12 9v4",
    key: "juzpu7"
}], ["path", {
    d: "M12 17h.01",
    key: "p32p05"
}]]
  , MS = z("triangle-alert", OS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const IS = [["path", {
    d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
    key: "pff0z6"
}]]
  , FS = z("twitter", IS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const VS = [["path", {
    d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
    key: "975kel"
}], ["circle", {
    cx: "12",
    cy: "7",
    r: "4",
    key: "17ys0d"
}]]
  , BS = z("user", VS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zS = [["path", {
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
  , US = z("users", zS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $S = [["path", {
    d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
    key: "cbrjhi"
}]]
  , Ug = z("wrench", $S);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const HS = [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]]
  , xa = z("x", HS);
/**
 * @license lucide-react v0.522.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const WS = [["path", {
    d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
    key: "1q2vi4"
}], ["path", {
    d: "m10 15 5-3-5-3z",
    key: "1jp15x"
}]]
  , KS = z("youtube", WS)
  , Yc = b.createContext({});
function Xc(e) {
    const t = b.useRef(null);
    return t.current === null && (t.current = e()),
    t.current
}
const wa = b.createContext(null)
  , Qc = b.createContext({
    transformPagePoint: e => e,
    isStatic: !1,
    reducedMotion: "never"
});
class qS extends b.Component {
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
function GS({children: e, isPresent: t}) {
    const n = b.useId()
      , r = b.useRef(null)
      , s = b.useRef({
        width: 0,
        height: 0,
        top: 0,
        left: 0
    })
      , {nonce: i} = b.useContext(Qc);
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
    c.jsx(qS, {
        isPresent: t,
        childRef: r,
        sizeRef: s,
        children: b.cloneElement(e, {
            ref: r
        })
    })
}
const YS = ({children: e, initial: t, isPresent: n, onExitComplete: r, custom: s, presenceAffectsLayout: i, mode: o}) => {
    const a = Xc(XS)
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
    o === "popLayout" && (e = c.jsx(GS, {
        isPresent: n,
        children: e
    })),
    c.jsx(wa.Provider, {
        value: f,
        children: e
    })
}
;
function XS() {
    return new Map
}
function $g(e=!0) {
    const t = b.useContext(wa);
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
const Vi = e => e.key || "";
function bh(e) {
    const t = [];
    return b.Children.forEach(e, n => {
        b.isValidElement(n) && t.push(n)
    }
    ),
    t
}
const Jc = typeof window < "u"
  , Hg = Jc ? b.useLayoutEffect : b.useEffect
  , ba = ({children: e, custom: t, initial: n=!0, onExitComplete: r, presenceAffectsLayout: s=!0, mode: i="sync", propagate: o=!1}) => {
    const [a,l] = $g(o)
      , u = b.useMemo( () => bh(e), [e])
      , f = o && !a ? [] : u.map(Vi)
      , d = b.useRef(!0)
      , h = b.useRef(u)
      , y = Xc( () => new Map)
      , [v,x] = b.useState(u)
      , [w,p] = b.useState(u);
    Hg( () => {
        d.current = !1,
        h.current = u;
        for (let k = 0; k < w.length; k++) {
            const j = Vi(w[k]);
            f.includes(j) ? y.delete(j) : y.get(j) !== !0 && y.set(j, !1)
        }
    }
    , [w, f.length, f.join("-")]);
    const m = [];
    if (u !== v) {
        let k = [...u];
        for (let j = 0; j < w.length; j++) {
            const E = w[j]
              , S = Vi(E);
            f.includes(S) || (k.splice(j, 0, E),
            m.push(E))
        }
        i === "wait" && m.length && (k = m),
        p(bh(k)),
        x(u);
        return
    }
    const {forceRender: g} = b.useContext(Yc);
    return c.jsx(c.Fragment, {
        children: w.map(k => {
            const j = Vi(k)
              , E = o && !a ? !1 : u === w || f.includes(j)
              , S = () => {
                if (y.has(j))
                    y.set(j, !0);
                else
                    return;
                let C = !0;
                y.forEach(D => {
                    D || (C = !1)
                }
                ),
                C && (g == null || g(),
                p(h.current),
                o && (l == null || l()),
                r && r())
            }
            ;
            return c.jsx(YS, {
                isPresent: E,
                initial: !d.current || n ? void 0 : !1,
                custom: E ? void 0 : t,
                presenceAffectsLayout: s,
                mode: i,
                onExitComplete: E ? void 0 : S,
                children: k
            }, j)
        }
        )
    })
}
  , st = e => e;
let Wg = st;
function Zc(e) {
    let t;
    return () => (t === void 0 && (t = e()),
    t)
}
const Hr = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r
}
  , Jt = e => e * 1e3
  , Zt = e => e / 1e3
  , QS = {
    useManualTiming: !1
};
function JS(e) {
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
  , ZS = 40;
function Kg(e, t) {
    let n = !1
      , r = !0;
    const s = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , i = () => n = !0
      , o = Bi.reduce( (p, m) => (p[m] = JS(i),
    p), {})
      , {read: a, resolveKeyframes: l, update: u, preRender: f, render: d, postRender: h} = o
      , y = () => {
        const p = performance.now();
        n = !1,
        s.delta = r ? 1e3 / 60 : Math.max(Math.min(p - s.timestamp, ZS), 1),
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
      , v = () => {
        n = !0,
        r = !0,
        s.isProcessing || e(y)
    }
    ;
    return {
        schedule: Bi.reduce( (p, m) => {
            const g = o[m];
            return p[m] = (k, j=!1, E=!1) => (n || v(),
            g.schedule(k, j, E)),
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
const {schedule: re, cancel: Pn, state: Te, steps: ll} = Kg(typeof requestAnimationFrame < "u" ? requestAnimationFrame : st, !0)
  , qg = b.createContext({
    strict: !1
})
  , kh = {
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
  , Wr = {};
for (const e in kh)
    Wr[e] = {
        isEnabled: t => kh[e].some(n => !!t[n])
    };
function eN(e) {
    for (const t in e)
        Wr[t] = {
            ...Wr[t],
            ...e[t]
        }
}
const tN = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);
function Io(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || tN.has(e)
}
let Gg = e => !Io(e);
function nN(e) {
    e && (Gg = t => t.startsWith("on") ? !Io(t) : e(t))
}
try {
    nN(require("@emotion/is-prop-valid").default)
} catch {}
function rN(e, t, n) {
    const r = {};
    for (const s in e)
        s === "values" && typeof e.values == "object" || (Gg(s) || n === !0 && Io(s) || !t && !Io(s) || e.draggable && s.startsWith("onDrag")) && (r[s] = e[s]);
    return r
}
function sN(e) {
    if (typeof Proxy > "u")
        return e;
    const t = new Map
      , n = (...r) => e(...r);
    return new Proxy(n,{
        get: (r, s) => s === "create" ? e : (t.has(s) || t.set(s, e(s)),
        t.get(s))
    })
}
const ka = b.createContext({});
function Js(e) {
    return typeof e == "string" || Array.isArray(e)
}
function Sa(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}
const ed = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"]
  , td = ["initial", ...ed];
function Na(e) {
    return Sa(e.animate) || td.some(t => Js(e[t]))
}
function Yg(e) {
    return !!(Na(e) || e.variants)
}
function iN(e, t) {
    if (Na(e)) {
        const {initial: n, animate: r} = e;
        return {
            initial: n === !1 || Js(n) ? n : void 0,
            animate: Js(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}
function oN(e) {
    const {initial: t, animate: n} = iN(e, b.useContext(ka));
    return b.useMemo( () => ({
        initial: t,
        animate: n
    }), [Sh(t), Sh(n)])
}
function Sh(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const aN = Symbol.for("motionComponentSymbol");
function Sr(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}
function lN(e, t, n) {
    return b.useCallback(r => {
        r && e.onMount && e.onMount(r),
        t && (r ? t.mount(r) : t.unmount()),
        n && (typeof n == "function" ? n(r) : Sr(n) && (n.current = r))
    }
    , [t])
}
const nd = e => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase()
  , uN = "framerAppearId"
  , Xg = "data-" + nd(uN)
  , {schedule: rd} = Kg(queueMicrotask, !1)
  , Qg = b.createContext({});
function cN(e, t, n, r, s) {
    var i, o;
    const {visualElement: a} = b.useContext(ka)
      , l = b.useContext(qg)
      , u = b.useContext(wa)
      , f = b.useContext(Qc).reducedMotion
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
      , y = b.useContext(Qg);
    h && !h.projection && s && (h.type === "html" || h.type === "svg") && dN(d.current, n, s, y);
    const v = b.useRef(!1);
    b.useInsertionEffect( () => {
        h && v.current && h.update(n, u)
    }
    );
    const x = n[Xg]
      , w = b.useRef(!!x && !(!((i = window.MotionHandoffIsComplete) === null || i === void 0) && i.call(window, x)) && ((o = window.MotionHasOptimisedAnimation) === null || o === void 0 ? void 0 : o.call(window, x)));
    return Hg( () => {
        h && (v.current = !0,
        window.MotionIsMounted = !0,
        h.updateFeatures(),
        rd.render(h.render),
        w.current && h.animationState && h.animationState.animateChanges())
    }
    ),
    b.useEffect( () => {
        h && (!w.current && h.animationState && h.animationState.animateChanges(),
        w.current && (queueMicrotask( () => {
            var p;
            (p = window.MotionHandoffMarkAsComplete) === null || p === void 0 || p.call(window, x)
        }
        ),
        w.current = !1))
    }
    ),
    h
}
function dN(e, t, n, r) {
    const {layoutId: s, layout: i, drag: o, dragConstraints: a, layoutScroll: l, layoutRoot: u} = t;
    e.projection = new n(e.latestValues,t["data-framer-portal-id"] ? void 0 : Jg(e.parent)),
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
function Jg(e) {
    if (e)
        return e.options.allowProjection !== !1 ? e.projection : Jg(e.parent)
}
function fN({preloadedFeatures: e, createVisualElement: t, useRender: n, useVisualState: r, Component: s}) {
    var i, o;
    e && eN(e);
    function a(u, f) {
        let d;
        const h = {
            ...b.useContext(Qc),
            ...u,
            layoutId: hN(u)
        }
          , {isStatic: y} = h
          , v = oN(u)
          , x = r(u, y);
        if (!y && Jc) {
            pN();
            const w = mN(h);
            d = w.MeasureLayout,
            v.visualElement = cN(s, x, h, t, w.ProjectionNode)
        }
        return c.jsxs(ka.Provider, {
            value: v,
            children: [d && v.visualElement ? c.jsx(d, {
                visualElement: v.visualElement,
                ...h
            }) : null, n(s, u, lN(x, v.visualElement, f), x, y, v.visualElement)]
        })
    }
    a.displayName = `motion.${typeof s == "string" ? s : `create(${(o = (i = s.displayName) !== null && i !== void 0 ? i : s.name) !== null && o !== void 0 ? o : ""})`}`;
    const l = b.forwardRef(a);
    return l[aN] = s,
    l
}
function hN({layoutId: e}) {
    const t = b.useContext(Yc).id;
    return t && e !== void 0 ? t + "-" + e : e
}
function pN(e, t) {
    b.useContext(qg).strict
}
function mN(e) {
    const {drag: t, layout: n} = Wr;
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
const gN = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function sd(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(gN.indexOf(e) > -1 || /[A-Z]/u.test(e))
}
function Nh(e) {
    const t = [{}, {}];
    return e == null || e.values.forEach( (n, r) => {
        t[0][r] = n.get(),
        t[1][r] = n.getVelocity()
    }
    ),
    t
}
function id(e, t, n, r) {
    if (typeof t == "function") {
        const [s,i] = Nh(r);
        t = t(n !== void 0 ? n : e.custom, s, i)
    }
    if (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function") {
        const [s,i] = Nh(r);
        t = t(n !== void 0 ? n : e.custom, s, i)
    }
    return t
}
const Eu = e => Array.isArray(e)
  , yN = e => !!(e && typeof e == "object" && e.mix && e.toValue)
  , vN = e => Eu(e) ? e[e.length - 1] || 0 : e
  , Fe = e => !!(e && e.getVelocity);
function io(e) {
    const t = Fe(e) ? e.get() : e;
    return yN(t) ? t.toValue() : t
}
function xN({scrapeMotionValuesFromProps: e, createRenderState: t, onUpdate: n}, r, s, i) {
    const o = {
        latestValues: wN(r, s, i, e),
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
const Zg = e => (t, n) => {
    const r = b.useContext(ka)
      , s = b.useContext(wa)
      , i = () => xN(e, t, r, s);
    return n ? i() : Xc(i)
}
;
function wN(e, t, n, r) {
    const s = {}
      , i = r(e, {});
    for (const h in i)
        s[h] = io(i[h]);
    let {initial: o, animate: a} = e;
    const l = Na(e)
      , u = Yg(e);
    t && u && !l && e.inherit !== !1 && (o === void 0 && (o = t.initial),
    a === void 0 && (a = t.animate));
    let f = n ? n.initial === !1 : !1;
    f = f || o === !1;
    const d = f ? a : o;
    if (d && typeof d != "boolean" && !Sa(d)) {
        const h = Array.isArray(d) ? d : [d];
        for (let y = 0; y < h.length; y++) {
            const v = id(e, h[y]);
            if (v) {
                const {transitionEnd: x, transition: w, ...p} = v;
                for (const m in p) {
                    let g = p[m];
                    if (Array.isArray(g)) {
                        const k = f ? g.length - 1 : 0;
                        g = g[k]
                    }
                    g !== null && (s[m] = g)
                }
                for (const m in x)
                    s[m] = x[m]
            }
        }
    }
    return s
}
const es = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"]
  , ir = new Set(es)
  , ey = e => t => typeof t == "string" && t.startsWith(e)
  , ty = ey("--")
  , bN = ey("var(--")
  , od = e => bN(e) ? kN.test(e.split("/*")[0].trim()) : !1
  , kN = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu
  , ny = (e, t) => t && typeof e == "number" ? t.transform(e) : e
  , sn = (e, t, n) => n > t ? t : n < e ? e : n
  , ts = {
    test: e => typeof e == "number",
    parse: parseFloat,
    transform: e => e
}
  , Zs = {
    ...ts,
    transform: e => sn(0, 1, e)
}
  , zi = {
    ...ts,
    default: 1
}
  , hi = e => ({
    test: t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
})
  , cn = hi("deg")
  , Bt = hi("%")
  , V = hi("px")
  , SN = hi("vh")
  , NN = hi("vw")
  , jh = {
    ...Bt,
    parse: e => Bt.parse(e) / 100,
    transform: e => Bt.transform(e * 100)
}
  , jN = {
    borderWidth: V,
    borderTopWidth: V,
    borderRightWidth: V,
    borderBottomWidth: V,
    borderLeftWidth: V,
    borderRadius: V,
    radius: V,
    borderTopLeftRadius: V,
    borderTopRightRadius: V,
    borderBottomRightRadius: V,
    borderBottomLeftRadius: V,
    width: V,
    maxWidth: V,
    height: V,
    maxHeight: V,
    top: V,
    right: V,
    bottom: V,
    left: V,
    padding: V,
    paddingTop: V,
    paddingRight: V,
    paddingBottom: V,
    paddingLeft: V,
    margin: V,
    marginTop: V,
    marginRight: V,
    marginBottom: V,
    marginLeft: V,
    backgroundPositionX: V,
    backgroundPositionY: V
}
  , CN = {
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
    distance: V,
    translateX: V,
    translateY: V,
    translateZ: V,
    x: V,
    y: V,
    z: V,
    perspective: V,
    transformPerspective: V,
    opacity: Zs,
    originX: jh,
    originY: jh,
    originZ: V
}
  , Ch = {
    ...ts,
    transform: Math.round
}
  , ad = {
    ...jN,
    ...CN,
    zIndex: Ch,
    size: V,
    fillOpacity: Zs,
    strokeOpacity: Zs,
    numOctaves: Ch
}
  , EN = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
}
  , TN = es.length;
function PN(e, t, n) {
    let r = ""
      , s = !0;
    for (let i = 0; i < TN; i++) {
        const o = es[i]
          , a = e[o];
        if (a === void 0)
            continue;
        let l = !0;
        if (typeof a == "number" ? l = a === (o.startsWith("scale") ? 1 : 0) : l = parseFloat(a) === 0,
        !l || n) {
            const u = ny(a, ad[o]);
            if (!l) {
                s = !1;
                const f = EN[o] || o;
                r += `${f}(${u}) `
            }
            n && (t[o] = u)
        }
    }
    return r = r.trim(),
    n ? r = n(t, s ? "" : r) : s && (r = "none"),
    r
}
function ld(e, t, n) {
    const {style: r, vars: s, transformOrigin: i} = e;
    let o = !1
      , a = !1;
    for (const l in t) {
        const u = t[l];
        if (ir.has(l)) {
            o = !0;
            continue
        } else if (ty(l)) {
            s[l] = u;
            continue
        } else {
            const f = ny(u, ad[l]);
            l.startsWith("origin") ? (a = !0,
            i[l] = f) : r[l] = f
        }
    }
    if (t.transform || (o || n ? r.transform = PN(t, e.transform, n) : r.transform && (r.transform = "none")),
    a) {
        const {originX: l="50%", originY: u="50%", originZ: f=0} = i;
        r.transformOrigin = `${l} ${u} ${f}`
    }
}
const RN = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
}
  , _N = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
function AN(e, t, n=1, r=0, s=!0) {
    e.pathLength = 1;
    const i = s ? RN : _N;
    e[i.offset] = V.transform(-r);
    const o = V.transform(t)
      , a = V.transform(n);
    e[i.array] = `${o} ${a}`
}
function Eh(e, t, n) {
    return typeof e == "string" ? e : V.transform(t + n * e)
}
function LN(e, t, n) {
    const r = Eh(t, e.x, e.width)
      , s = Eh(n, e.y, e.height);
    return `${r} ${s}`
}
function ud(e, {attrX: t, attrY: n, attrScale: r, originX: s, originY: i, pathLength: o, pathSpacing: a=1, pathOffset: l=0, ...u}, f, d) {
    if (ld(e, u, d),
    f) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style,
    e.style = {};
    const {attrs: h, style: y, dimensions: v} = e;
    h.transform && (v && (y.transform = h.transform),
    delete h.transform),
    v && (s !== void 0 || i !== void 0 || y.transform) && (y.transformOrigin = LN(v, s !== void 0 ? s : .5, i !== void 0 ? i : .5)),
    t !== void 0 && (h.x = t),
    n !== void 0 && (h.y = n),
    r !== void 0 && (h.scale = r),
    o !== void 0 && AN(h, o, a, l, !1)
}
const cd = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
})
  , ry = () => ({
    ...cd(),
    attrs: {}
})
  , dd = e => typeof e == "string" && e.toLowerCase() === "svg";
function sy(e, {style: t, vars: n}, r, s) {
    Object.assign(e.style, t, s && s.getProjectionStyles(r));
    for (const i in n)
        e.style.setProperty(i, n[i])
}
const iy = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);
function oy(e, t, n, r) {
    sy(e, t, void 0, r);
    for (const s in t.attrs)
        e.setAttribute(iy.has(s) ? s : nd(s), t.attrs[s])
}
const Fo = {};
function DN(e) {
    Object.assign(Fo, e)
}
function ay(e, {layout: t, layoutId: n}) {
    return ir.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Fo[e] || e === "opacity")
}
function fd(e, t, n) {
    var r;
    const {style: s} = e
      , i = {};
    for (const o in s)
        (Fe(s[o]) || t.style && Fe(t.style[o]) || ay(o, e) || ((r = n == null ? void 0 : n.getValue(o)) === null || r === void 0 ? void 0 : r.liveStyle) !== void 0) && (i[o] = s[o]);
    return i
}
function ly(e, t, n) {
    const r = fd(e, t, n);
    for (const s in e)
        if (Fe(e[s]) || Fe(t[s])) {
            const i = es.indexOf(s) !== -1 ? "attr" + s.charAt(0).toUpperCase() + s.substring(1) : s;
            r[i] = e[s]
        }
    return r
}
function ON(e, t) {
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
const Th = ["x", "y", "width", "height", "cx", "cy", "r"]
  , MN = {
    useVisualState: Zg({
        scrapeMotionValuesFromProps: ly,
        createRenderState: ry,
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
                for (let a = 0; a < Th.length; a++) {
                    const l = Th[a];
                    e[l] !== t[l] && (o = !0)
                }
            o && re.read( () => {
                ON(n, r),
                re.render( () => {
                    ud(r, s, dd(n.tagName), e.transformTemplate),
                    oy(n, r)
                }
                )
            }
            )
        }
    })
}
  , IN = {
    useVisualState: Zg({
        scrapeMotionValuesFromProps: fd,
        createRenderState: cd
    })
};
function uy(e, t, n) {
    for (const r in t)
        !Fe(t[r]) && !ay(r, n) && (e[r] = t[r])
}
function FN({transformTemplate: e}, t) {
    return b.useMemo( () => {
        const n = cd();
        return ld(n, t, e),
        Object.assign({}, n.vars, n.style)
    }
    , [t])
}
function VN(e, t) {
    const n = e.style || {}
      , r = {};
    return uy(r, n, e),
    Object.assign(r, FN(e, t)),
    r
}
function BN(e, t) {
    const n = {}
      , r = VN(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1,
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none",
    r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    n.style = r,
    n
}
function zN(e, t, n, r) {
    const s = b.useMemo( () => {
        const i = ry();
        return ud(i, t, dd(r), e.transformTemplate),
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
        uy(i, e.style, e),
        s.style = {
            ...i,
            ...s.style
        }
    }
    return s
}
function UN(e=!1) {
    return (n, r, s, {latestValues: i}, o) => {
        const l = (sd(n) ? zN : BN)(r, i, o, n)
          , u = rN(r, typeof n == "string", e)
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
function $N(e, t) {
    return function(r, {forwardMotionProps: s}={
        forwardMotionProps: !1
    }) {
        const o = {
            ...sd(r) ? MN : IN,
            preloadedFeatures: e,
            useRender: UN(s),
            createVisualElement: t,
            Component: r
        };
        return fN(o)
    }
}
function cy(e, t) {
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
function ja(e, t, n) {
    const r = e.getProps();
    return id(r, t, n !== void 0 ? n : r.custom, e)
}
const HN = Zc( () => window.ScrollTimeline !== void 0);
class WN {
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
            if (HN() && s.attachTimeline)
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
class KN extends WN {
    then(t, n) {
        return Promise.all(this.animations).then(t).catch(n)
    }
}
function hd(e, t) {
    return e ? e[t] || e.default || e : void 0
}
const Tu = 2e4;
function dy(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Tu; )
        t += n,
        r = e.next(t);
    return t >= Tu ? 1 / 0 : t
}
function pd(e) {
    return typeof e == "function"
}
function Ph(e, t) {
    e.timeline = t,
    e.onfinish = null
}
const md = e => Array.isArray(e) && typeof e[0] == "number"
  , qN = {
    linearEasing: void 0
};
function GN(e, t) {
    const n = Zc(e);
    return () => {
        var r;
        return (r = qN[t]) !== null && r !== void 0 ? r : n()
    }
}
const Vo = GN( () => {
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
  , fy = (e, t, n=10) => {
    let r = "";
    const s = Math.max(Math.round(t / n), 2);
    for (let i = 0; i < s; i++)
        r += e(Hr(0, s - 1, i)) + ", ";
    return `linear(${r.substring(0, r.length - 2)})`
}
;
function hy(e) {
    return !!(typeof e == "function" && Vo() || !e || typeof e == "string" && (e in Pu || Vo()) || md(e) || Array.isArray(e) && e.every(hy))
}
const ys = ([e,t,n,r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`
  , Pu = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: ys([0, .65, .55, 1]),
    circOut: ys([.55, 0, 1, .45]),
    backIn: ys([.31, .01, .66, -.59]),
    backOut: ys([.33, 1.53, .69, .99])
};
function py(e, t) {
    if (e)
        return typeof e == "function" && Vo() ? fy(e, t) : md(e) ? ys(e) : Array.isArray(e) ? e.map(n => py(n, t) || Pu.easeOut) : Pu[e]
}
const Ct = {
    x: !1,
    y: !1
};
function my() {
    return Ct.x || Ct.y
}
function YN(e, t, n) {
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
function gy(e, t) {
    const n = YN(e)
      , r = new AbortController
      , s = {
        passive: !0,
        ...t,
        signal: r.signal
    };
    return [n, s, () => r.abort()]
}
function Rh(e) {
    return t => {
        t.pointerType === "touch" || my() || e(t)
    }
}
function XN(e, t, n={}) {
    const [r,s,i] = gy(e, n)
      , o = Rh(a => {
        const {target: l} = a
          , u = t(a);
        if (typeof u != "function" || !l)
            return;
        const f = Rh(d => {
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
const yy = (e, t) => t ? e === t ? !0 : yy(e, t.parentElement) : !1
  , gd = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1
  , QN = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function JN(e) {
    return QN.has(e.tagName) || e.tabIndex !== -1
}
const vs = new WeakSet;
function _h(e) {
    return t => {
        t.key === "Enter" && e(t)
    }
}
function ul(e, t) {
    e.dispatchEvent(new PointerEvent("pointer" + t,{
        isPrimary: !0,
        bubbles: !0
    }))
}
const ZN = (e, t) => {
    const n = e.currentTarget;
    if (!n)
        return;
    const r = _h( () => {
        if (vs.has(n))
            return;
        ul(n, "down");
        const s = _h( () => {
            ul(n, "up")
        }
        )
          , i = () => ul(n, "cancel");
        n.addEventListener("keyup", s, t),
        n.addEventListener("blur", i, t)
    }
    );
    n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t)
}
;
function Ah(e) {
    return gd(e) && !my()
}
function ej(e, t, n={}) {
    const [r,s,i] = gy(e, n)
      , o = a => {
        const l = a.currentTarget;
        if (!Ah(a) || vs.has(l))
            return;
        vs.add(l);
        const u = t(a)
          , f = (y, v) => {
            window.removeEventListener("pointerup", d),
            window.removeEventListener("pointercancel", h),
            !(!Ah(y) || !vs.has(l)) && (vs.delete(l),
            typeof u == "function" && u(y, {
                success: v
            }))
        }
          , d = y => {
            f(y, n.useGlobalTarget || yy(l, y.target))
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
        !JN(a) && a.getAttribute("tabindex") === null && (a.tabIndex = 0),
        (n.useGlobalTarget ? window : a).addEventListener("pointerdown", o, s),
        a.addEventListener("focus", u => ZN(u, s), s)
    }
    ),
    i
}
function tj(e) {
    return e === "x" || e === "y" ? Ct[e] ? null : (Ct[e] = !0,
    () => {
        Ct[e] = !1
    }
    ) : Ct.x || Ct.y ? null : (Ct.x = Ct.y = !0,
    () => {
        Ct.x = Ct.y = !1
    }
    )
}
const vy = new Set(["width", "height", "top", "left", "right", "bottom", ...es]);
let oo;
function nj() {
    oo = void 0
}
const zt = {
    now: () => (oo === void 0 && zt.set(Te.isProcessing || QS.useManualTiming ? Te.timestamp : performance.now()),
    oo),
    set: e => {
        oo = e,
        queueMicrotask(nj)
    }
};
function yd(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}
function vd(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
class xd {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return yd(this.subscriptions, t),
        () => vd(this.subscriptions, t)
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
function xy(e, t) {
    return t ? e * (1e3 / t) : 0
}
const Lh = 30
  , rj = e => !isNaN(parseFloat(e));
class sj {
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
        this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = rj(this.current))
    }
    setPrevFrameValue(t=this.current) {
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new xd);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(),
            re.read( () => {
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
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > Lh)
            return 0;
        const n = Math.min(this.updatedAt - this.prevUpdatedAt, Lh);
        return xy(parseFloat(this.current) - parseFloat(this.prevFrameValue), n)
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
function ei(e, t) {
    return new sj(e,t)
}
function ij(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, ei(n))
}
function oj(e, t) {
    const n = ja(e, t);
    let {transitionEnd: r={}, transition: s={}, ...i} = n || {};
    i = {
        ...i,
        ...r
    };
    for (const o in i) {
        const a = vN(i[o]);
        ij(e, o, a)
    }
}
function aj(e) {
    return !!(Fe(e) && e.add)
}
function Ru(e, t) {
    const n = e.getValue("willChange");
    if (aj(n))
        return n.add(t)
}
function wy(e) {
    return e.props[Xg]
}
const by = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e
  , lj = 1e-7
  , uj = 12;
function cj(e, t, n, r, s) {
    let i, o, a = 0;
    do
        o = t + (n - t) / 2,
        i = by(o, r, s) - e,
        i > 0 ? n = o : t = o;
    while (Math.abs(i) > lj && ++a < uj);
    return o
}
function pi(e, t, n, r) {
    if (e === t && n === r)
        return st;
    const s = i => cj(i, 0, 1, e, n);
    return i => i === 0 || i === 1 ? i : by(s(i), t, r)
}
const ky = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2
  , Sy = e => t => 1 - e(1 - t)
  , Ny = pi(.33, 1.53, .69, .99)
  , wd = Sy(Ny)
  , jy = ky(wd)
  , Cy = e => (e *= 2) < 1 ? .5 * wd(e) : .5 * (2 - Math.pow(2, -10 * (e - 1)))
  , bd = e => 1 - Math.sin(Math.acos(e))
  , Ey = Sy(bd)
  , Ty = ky(bd)
  , Py = e => /^0[^.\s]+$/u.test(e);
function dj(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Py(e) : !0
}
const Ps = e => Math.round(e * 1e5) / 1e5
  , kd = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function fj(e) {
    return e == null
}
const hj = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , Sd = (e, t) => n => !!(typeof n == "string" && hj.test(n) && n.startsWith(e) || t && !fj(n) && Object.prototype.hasOwnProperty.call(n, t))
  , Ry = (e, t, n) => r => {
    if (typeof r != "string")
        return r;
    const [s,i,o,a] = r.match(kd);
    return {
        [e]: parseFloat(s),
        [t]: parseFloat(i),
        [n]: parseFloat(o),
        alpha: a !== void 0 ? parseFloat(a) : 1
    }
}
  , pj = e => sn(0, 255, e)
  , cl = {
    ...ts,
    transform: e => Math.round(pj(e))
}
  , Kn = {
    test: Sd("rgb", "red"),
    parse: Ry("red", "green", "blue"),
    transform: ({red: e, green: t, blue: n, alpha: r=1}) => "rgba(" + cl.transform(e) + ", " + cl.transform(t) + ", " + cl.transform(n) + ", " + Ps(Zs.transform(r)) + ")"
};
function mj(e) {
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
const _u = {
    test: Sd("#"),
    parse: mj,
    transform: Kn.transform
}
  , Nr = {
    test: Sd("hsl", "hue"),
    parse: Ry("hue", "saturation", "lightness"),
    transform: ({hue: e, saturation: t, lightness: n, alpha: r=1}) => "hsla(" + Math.round(e) + ", " + Bt.transform(Ps(t)) + ", " + Bt.transform(Ps(n)) + ", " + Ps(Zs.transform(r)) + ")"
}
  , De = {
    test: e => Kn.test(e) || _u.test(e) || Nr.test(e),
    parse: e => Kn.test(e) ? Kn.parse(e) : Nr.test(e) ? Nr.parse(e) : _u.parse(e),
    transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? Kn.transform(e) : Nr.transform(e)
}
  , gj = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function yj(e) {
    var t, n;
    return isNaN(e) && typeof e == "string" && (((t = e.match(kd)) === null || t === void 0 ? void 0 : t.length) || 0) + (((n = e.match(gj)) === null || n === void 0 ? void 0 : n.length) || 0) > 0
}
const _y = "number"
  , Ay = "color"
  , vj = "var"
  , xj = "var("
  , Dh = "${}"
  , wj = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ti(e) {
    const t = e.toString()
      , n = []
      , r = {
        color: [],
        number: [],
        var: []
    }
      , s = [];
    let i = 0;
    const a = t.replace(wj, l => (De.test(l) ? (r.color.push(i),
    s.push(Ay),
    n.push(De.parse(l))) : l.startsWith(xj) ? (r.var.push(i),
    s.push(vj),
    n.push(l)) : (r.number.push(i),
    s.push(_y),
    n.push(parseFloat(l))),
    ++i,
    Dh)).split(Dh);
    return {
        values: n,
        split: a,
        indexes: r,
        types: s
    }
}
function Ly(e) {
    return ti(e).values
}
function Dy(e) {
    const {split: t, types: n} = ti(e)
      , r = t.length;
    return s => {
        let i = "";
        for (let o = 0; o < r; o++)
            if (i += t[o],
            s[o] !== void 0) {
                const a = n[o];
                a === _y ? i += Ps(s[o]) : a === Ay ? i += De.transform(s[o]) : i += s[o]
            }
        return i
    }
}
const bj = e => typeof e == "number" ? 0 : e;
function kj(e) {
    const t = Ly(e);
    return Dy(e)(t.map(bj))
}
const Rn = {
    test: yj,
    parse: Ly,
    createTransformer: Dy,
    getAnimatableNone: kj
}
  , Sj = new Set(["brightness", "contrast", "saturate", "opacity"]);
function Nj(e) {
    const [t,n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow")
        return e;
    const [r] = n.match(kd) || [];
    if (!r)
        return e;
    const s = n.replace(r, "");
    let i = Sj.has(t) ? 1 : 0;
    return r !== n && (i *= 100),
    t + "(" + i + s + ")"
}
const jj = /\b([a-z-]*)\(.*?\)/gu
  , Au = {
    ...Rn,
    getAnimatableNone: e => {
        const t = e.match(jj);
        return t ? t.map(Nj).join(" ") : e
    }
}
  , Cj = {
    ...ad,
    color: De,
    backgroundColor: De,
    outlineColor: De,
    fill: De,
    stroke: De,
    borderColor: De,
    borderTopColor: De,
    borderRightColor: De,
    borderBottomColor: De,
    borderLeftColor: De,
    filter: Au,
    WebkitFilter: Au
}
  , Nd = e => Cj[e];
function Oy(e, t) {
    let n = Nd(e);
    return n !== Au && (n = Rn),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const Ej = new Set(["auto", "none", "0"]);
function Tj(e, t, n) {
    let r = 0, s;
    for (; r < e.length && !s; ) {
        const i = e[r];
        typeof i == "string" && !Ej.has(i) && ti(i).values.length && (s = e[r]),
        r++
    }
    if (s && n)
        for (const i of t)
            e[i] = Oy(n, s)
}
const Oh = e => e === ts || e === V
  , Mh = (e, t) => parseFloat(e.split(", ")[t])
  , Ih = (e, t) => (n, {transform: r}) => {
    if (r === "none" || !r)
        return 0;
    const s = r.match(/^matrix3d\((.+)\)$/u);
    if (s)
        return Mh(s[1], t);
    {
        const i = r.match(/^matrix\((.+)\)$/u);
        return i ? Mh(i[1], e) : 0
    }
}
  , Pj = new Set(["x", "y", "z"])
  , Rj = es.filter(e => !Pj.has(e));
function _j(e) {
    const t = [];
    return Rj.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]),
        r.set(n.startsWith("scale") ? 1 : 0))
    }
    ),
    t
}
const Kr = {
    width: ({x: e}, {paddingLeft: t="0", paddingRight: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({y: e}, {paddingTop: t="0", paddingBottom: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {top: t}) => parseFloat(t),
    left: (e, {left: t}) => parseFloat(t),
    bottom: ({y: e}, {top: t}) => parseFloat(t) + (e.max - e.min),
    right: ({x: e}, {left: t}) => parseFloat(t) + (e.max - e.min),
    x: Ih(4, 13),
    y: Ih(5, 14)
};
Kr.translateX = Kr.x;
Kr.translateY = Kr.y;
const Xn = new Set;
let Lu = !1
  , Du = !1;
function My() {
    if (Du) {
        const e = Array.from(Xn).filter(r => r.needsMeasurement)
          , t = new Set(e.map(r => r.element))
          , n = new Map;
        t.forEach(r => {
            const s = _j(r);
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
    Du = !1,
    Lu = !1,
    Xn.forEach(e => e.complete()),
    Xn.clear()
}
function Iy() {
    Xn.forEach(e => {
        e.readKeyframes(),
        e.needsMeasurement && (Du = !0)
    }
    )
}
function Aj() {
    Iy(),
    My()
}
class jd {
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
        Lu || (Lu = !0,
        re.read(Iy),
        re.resolveKeyframes(My))) : (this.readKeyframes(),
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
const Fy = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e)
  , Lj = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function Dj(e) {
    const t = Lj.exec(e);
    if (!t)
        return [, ];
    const [,n,r,s] = t;
    return [`--${n ?? r}`, s]
}
function Vy(e, t, n=1) {
    const [r,s] = Dj(e);
    if (!r)
        return;
    const i = window.getComputedStyle(t).getPropertyValue(r);
    if (i) {
        const o = i.trim();
        return Fy(o) ? parseFloat(o) : o
    }
    return od(s) ? Vy(s, t, n + 1) : s
}
const By = e => t => t.test(e)
  , Oj = {
    test: e => e === "auto",
    parse: e => e
}
  , zy = [ts, V, Bt, cn, NN, SN, Oj]
  , Fh = e => zy.find(By(e));
class Uy extends jd {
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
            od(u))) {
                const f = Vy(u, n.current);
                f !== void 0 && (t[l] = f),
                l === t.length - 1 && (this.finalKeyframe = u)
            }
        }
        if (this.resolveNoneKeyframes(),
        !vy.has(r) || t.length !== 2)
            return;
        const [s,i] = t
          , o = Fh(s)
          , a = Fh(i);
        if (o !== a)
            if (Oh(o) && Oh(a))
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
            dj(t[s]) && r.push(s);
        r.length && Tj(t, r, n)
    }
    measureInitialState() {
        const {element: t, unresolvedKeyframes: n, name: r} = this;
        if (!t || !t.current)
            return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = Kr[r](t.measureViewportBox(), window.getComputedStyle(t.current)),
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
        s[o] = Kr[r](n.measureViewportBox(), window.getComputedStyle(n.current)),
        a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a),
        !((t = this.removedTransforms) === null || t === void 0) && t.length && this.removedTransforms.forEach( ([l,u]) => {
            n.getValue(l).set(u)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
const Vh = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (Rn.test(e) || e === "0") && !e.startsWith("url("));
function Mj(e) {
    const t = e[0];
    if (e.length === 1)
        return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t)
            return !0
}
function Ij(e, t, n, r) {
    const s = e[0];
    if (s === null)
        return !1;
    if (t === "display" || t === "visibility")
        return !0;
    const i = e[e.length - 1]
      , o = Vh(s, t)
      , a = Vh(i, t);
    return !o || !a ? !1 : Mj(e) || (n === "spring" || pd(n)) && r
}
const Fj = e => e !== null;
function Ca(e, {repeat: t, repeatType: n="loop"}, r) {
    const s = e.filter(Fj)
      , i = t && n !== "loop" && t % 2 === 1 ? 0 : s.length - 1;
    return !i || r === void 0 ? s[i] : r
}
const Vj = 40;
class $y {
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
        return this.resolvedAt ? this.resolvedAt - this.createdAt > Vj ? this.resolvedAt : this.createdAt : this.createdAt
    }
    get resolved() {
        return !this._resolved && !this.hasAttemptedResolve && Aj(),
        this._resolved
    }
    onKeyframesResolved(t, n) {
        this.resolvedAt = zt.now(),
        this.hasAttemptedResolve = !0;
        const {name: r, type: s, velocity: i, delay: o, onComplete: a, onUpdate: l, isGenerator: u} = this.options;
        if (!u && !Ij(t, r, s, i))
            if (o)
                this.options.duration = 0;
            else {
                l && l(Ca(t, this.options, n)),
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
function dl(e, t, n) {
    return n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
function Bj({hue: e, saturation: t, lightness: n, alpha: r}) {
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
        s = dl(l, a, e + 1 / 3),
        i = dl(l, a, e),
        o = dl(l, a, e - 1 / 3)
    }
    return {
        red: Math.round(s * 255),
        green: Math.round(i * 255),
        blue: Math.round(o * 255),
        alpha: r
    }
}
function Bo(e, t) {
    return n => n > 0 ? t : e
}
const fl = (e, t, n) => {
    const r = e * e
      , s = n * (t * t - r) + r;
    return s < 0 ? 0 : Math.sqrt(s)
}
  , zj = [_u, Kn, Nr]
  , Uj = e => zj.find(t => t.test(e));
function Bh(e) {
    const t = Uj(e);
    if (!t)
        return !1;
    let n = t.parse(e);
    return t === Nr && (n = Bj(n)),
    n
}
const zh = (e, t) => {
    const n = Bh(e)
      , r = Bh(t);
    if (!n || !r)
        return Bo(e, t);
    const s = {
        ...n
    };
    return i => (s.red = fl(n.red, r.red, i),
    s.green = fl(n.green, r.green, i),
    s.blue = fl(n.blue, r.blue, i),
    s.alpha = ae(n.alpha, r.alpha, i),
    Kn.transform(s))
}
  , $j = (e, t) => n => t(e(n))
  , mi = (...e) => e.reduce($j)
  , Ou = new Set(["none", "hidden"]);
function Hj(e, t) {
    return Ou.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}
function Wj(e, t) {
    return n => ae(e, t, n)
}
function Cd(e) {
    return typeof e == "number" ? Wj : typeof e == "string" ? od(e) ? Bo : De.test(e) ? zh : Gj : Array.isArray(e) ? Hy : typeof e == "object" ? De.test(e) ? zh : Kj : Bo
}
function Hy(e, t) {
    const n = [...e]
      , r = n.length
      , s = e.map( (i, o) => Cd(i)(i, t[o]));
    return i => {
        for (let o = 0; o < r; o++)
            n[o] = s[o](i);
        return n
    }
}
function Kj(e, t) {
    const n = {
        ...e,
        ...t
    }
      , r = {};
    for (const s in n)
        e[s] !== void 0 && t[s] !== void 0 && (r[s] = Cd(e[s])(e[s], t[s]));
    return s => {
        for (const i in r)
            n[i] = r[i](s);
        return n
    }
}
function qj(e, t) {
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
const Gj = (e, t) => {
    const n = Rn.createTransformer(t)
      , r = ti(e)
      , s = ti(t);
    return r.indexes.var.length === s.indexes.var.length && r.indexes.color.length === s.indexes.color.length && r.indexes.number.length >= s.indexes.number.length ? Ou.has(e) && !s.values.length || Ou.has(t) && !r.values.length ? Hj(e, t) : mi(Hy(qj(r, s), s.values), n) : Bo(e, t)
}
;
function Wy(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number" ? ae(e, t, n) : Cd(e)(e, t)
}
const Yj = 5;
function Ky(e, t, n) {
    const r = Math.max(t - Yj, 0);
    return xy(n - e(r), t - r)
}
const de = {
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
  , hl = .001;
function Xj({duration: e=de.duration, bounce: t=de.bounce, velocity: n=de.velocity, mass: r=de.mass}) {
    let s, i, o = 1 - t;
    o = sn(de.minDamping, de.maxDamping, o),
    e = sn(de.minDuration, de.maxDuration, Zt(e)),
    o < 1 ? (s = u => {
        const f = u * o
          , d = f * e
          , h = f - n
          , y = Mu(u, o)
          , v = Math.exp(-d);
        return hl - h / y * v
    }
    ,
    i = u => {
        const d = u * o * e
          , h = d * n + n
          , y = Math.pow(o, 2) * Math.pow(u, 2) * e
          , v = Math.exp(-d)
          , x = Mu(Math.pow(u, 2), o);
        return (-s(u) + hl > 0 ? -1 : 1) * ((h - y) * v) / x
    }
    ) : (s = u => {
        const f = Math.exp(-u * e)
          , d = (u - n) * e + 1;
        return -hl + f * d
    }
    ,
    i = u => {
        const f = Math.exp(-u * e)
          , d = (n - u) * (e * e);
        return f * d
    }
    );
    const a = 5 / e
      , l = Jj(s, i, a);
    if (e = Jt(e),
    isNaN(l))
        return {
            stiffness: de.stiffness,
            damping: de.damping,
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
const Qj = 12;
function Jj(e, t, n) {
    let r = n;
    for (let s = 1; s < Qj; s++)
        r = r - e(r) / t(r);
    return r
}
function Mu(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const Zj = ["duration", "bounce"]
  , eC = ["stiffness", "damping", "mass"];
function Uh(e, t) {
    return t.some(n => e[n] !== void 0)
}
function tC(e) {
    let t = {
        velocity: de.velocity,
        stiffness: de.stiffness,
        damping: de.damping,
        mass: de.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!Uh(e, eC) && Uh(e, Zj))
        if (e.visualDuration) {
            const n = e.visualDuration
              , r = 2 * Math.PI / (n * 1.2)
              , s = r * r
              , i = 2 * sn(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(s);
            t = {
                ...t,
                mass: de.mass,
                stiffness: s,
                damping: i
            }
        } else {
            const n = Xj(e);
            t = {
                ...t,
                ...n,
                mass: de.mass
            },
            t.isResolvedFromDuration = !0
        }
    return t
}
function qy(e=de.visualDuration, t=de.bounce) {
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
      , {stiffness: l, damping: u, mass: f, duration: d, velocity: h, isResolvedFromDuration: y} = tC({
        ...n,
        velocity: -Zt(n.velocity || 0)
    })
      , v = h || 0
      , x = u / (2 * Math.sqrt(l * f))
      , w = o - i
      , p = Zt(Math.sqrt(l / f))
      , m = Math.abs(w) < 5;
    r || (r = m ? de.restSpeed.granular : de.restSpeed.default),
    s || (s = m ? de.restDelta.granular : de.restDelta.default);
    let g;
    if (x < 1) {
        const j = Mu(p, x);
        g = E => {
            const S = Math.exp(-x * p * E);
            return o - S * ((v + x * p * w) / j * Math.sin(j * E) + w * Math.cos(j * E))
        }
    } else if (x === 1)
        g = j => o - Math.exp(-p * j) * (w + (v + p * w) * j);
    else {
        const j = p * Math.sqrt(x * x - 1);
        g = E => {
            const S = Math.exp(-x * p * E)
              , C = Math.min(j * E, 300);
            return o - S * ((v + x * p * w) * Math.sinh(C) + j * w * Math.cosh(C)) / j
        }
    }
    const k = {
        calculatedDuration: y && d || null,
        next: j => {
            const E = g(j);
            if (y)
                a.done = j >= d;
            else {
                let S = 0;
                x < 1 && (S = j === 0 ? Jt(v) : Ky(g, j, E));
                const C = Math.abs(S) <= r
                  , D = Math.abs(o - E) <= s;
                a.done = C && D
            }
            return a.value = a.done ? o : E,
            a
        }
        ,
        toString: () => {
            const j = Math.min(dy(k), Tu)
              , E = fy(S => k.next(j * S).value, j, 30);
            return j + "ms " + E
        }
    };
    return k
}
function $h({keyframes: e, velocity: t=0, power: n=.8, timeConstant: r=325, bounceDamping: s=10, bounceStiffness: i=500, modifyTarget: o, min: a, max: l, restDelta: u=.5, restSpeed: f}) {
    const d = e[0]
      , h = {
        done: !1,
        value: d
    }
      , y = C => a !== void 0 && C < a || l !== void 0 && C > l
      , v = C => a === void 0 ? l : l === void 0 || Math.abs(a - C) < Math.abs(l - C) ? a : l;
    let x = n * t;
    const w = d + x
      , p = o === void 0 ? w : o(w);
    p !== w && (x = p - d);
    const m = C => -x * Math.exp(-C / r)
      , g = C => p + m(C)
      , k = C => {
        const D = m(C)
          , A = g(C);
        h.done = Math.abs(D) <= u,
        h.value = h.done ? p : A
    }
    ;
    let j, E;
    const S = C => {
        y(h.value) && (j = C,
        E = qy({
            keyframes: [h.value, v(h.value)],
            velocity: Ky(g, C, h.value),
            damping: s,
            stiffness: i,
            restDelta: u,
            restSpeed: f
        }))
    }
    ;
    return S(0),
    {
        calculatedDuration: null,
        next: C => {
            let D = !1;
            return !E && j === void 0 && (D = !0,
            k(C),
            S(C)),
            j !== void 0 && C >= j ? E.next(C - j) : (!D && k(C),
            h)
        }
    }
}
const nC = pi(.42, 0, 1, 1)
  , rC = pi(0, 0, .58, 1)
  , Gy = pi(.42, 0, .58, 1)
  , sC = e => Array.isArray(e) && typeof e[0] != "number"
  , iC = {
    linear: st,
    easeIn: nC,
    easeInOut: Gy,
    easeOut: rC,
    circIn: bd,
    circInOut: Ty,
    circOut: Ey,
    backIn: wd,
    backInOut: jy,
    backOut: Ny,
    anticipate: Cy
}
  , Hh = e => {
    if (md(e)) {
        Wg(e.length === 4);
        const [t,n,r,s] = e;
        return pi(t, n, r, s)
    } else if (typeof e == "string")
        return iC[e];
    return e
}
;
function oC(e, t, n) {
    const r = []
      , s = n || Wy
      , i = e.length - 1;
    for (let o = 0; o < i; o++) {
        let a = s(e[o], e[o + 1]);
        if (t) {
            const l = Array.isArray(t) ? t[o] || st : t;
            a = mi(l, a)
        }
        r.push(a)
    }
    return r
}
function aC(e, t, {clamp: n=!0, ease: r, mixer: s}={}) {
    const i = e.length;
    if (Wg(i === t.length),
    i === 1)
        return () => t[0];
    if (i === 2 && t[0] === t[1])
        return () => t[1];
    const o = e[0] === e[1];
    e[0] > e[i - 1] && (e = [...e].reverse(),
    t = [...t].reverse());
    const a = oC(t, r, s)
      , l = a.length
      , u = f => {
        if (o && f < e[0])
            return t[0];
        let d = 0;
        if (l > 1)
            for (; d < e.length - 2 && !(f < e[d + 1]); d++)
                ;
        const h = Hr(e[d], e[d + 1], f);
        return a[d](h)
    }
    ;
    return n ? f => u(sn(e[0], e[i - 1], f)) : u
}
function lC(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const s = Hr(0, t, r);
        e.push(ae(n, 1, s))
    }
}
function uC(e) {
    const t = [0];
    return lC(t, e.length - 1),
    t
}
function cC(e, t) {
    return e.map(n => n * t)
}
function dC(e, t) {
    return e.map( () => t || Gy).splice(0, e.length - 1)
}
function zo({duration: e=300, keyframes: t, times: n, ease: r="easeInOut"}) {
    const s = sC(r) ? r.map(Hh) : Hh(r)
      , i = {
        done: !1,
        value: t[0]
    }
      , o = cC(n && n.length === t.length ? n : uC(t), e)
      , a = aC(o, t, {
        ease: Array.isArray(s) ? s : dC(t, s)
    });
    return {
        calculatedDuration: e,
        next: l => (i.value = a(l),
        i.done = l >= e,
        i)
    }
}
const fC = e => {
    const t = ({timestamp: n}) => e(n);
    return {
        start: () => re.update(t, !0),
        stop: () => Pn(t),
        now: () => Te.isProcessing ? Te.timestamp : zt.now()
    }
}
  , hC = {
    decay: $h,
    inertia: $h,
    tween: zo,
    keyframes: zo,
    spring: qy
}
  , pC = e => e / 100;
class Ed extends $y {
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
          , o = (s == null ? void 0 : s.KeyframeResolver) || jd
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
          , a = pd(n) ? n : hC[n] || zo;
        let l, u;
        a !== zo && typeof t[0] != "number" && (l = mi(pC, Wy(t[0], t[1])),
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
        f.calculatedDuration === null && (f.calculatedDuration = dy(f));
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
            const {keyframes: C} = this.options;
            return {
                done: !0,
                value: C[C.length - 1]
            }
        }
        const {finalKeyframe: s, generator: i, mirroredGenerator: o, mapPercentToKeyframes: a, keyframes: l, calculatedDuration: u, totalDuration: f, resolvedDuration: d} = r;
        if (this.startTime === null)
            return i.next(0);
        const {delay: h, repeat: y, repeatType: v, repeatDelay: x, onUpdate: w} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - f / this.speed, this.startTime)),
        n ? this.currentTime = t : this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = Math.round(t - this.startTime) * this.speed;
        const p = this.currentTime - h * (this.speed >= 0 ? 1 : -1)
          , m = this.speed >= 0 ? p < 0 : p > f;
        this.currentTime = Math.max(p, 0),
        this.state === "finished" && this.holdTime === null && (this.currentTime = f);
        let g = this.currentTime
          , k = i;
        if (y) {
            const C = Math.min(this.currentTime, f) / d;
            let D = Math.floor(C)
              , A = C % 1;
            !A && C >= 1 && (A = 1),
            A === 1 && D--,
            D = Math.min(D, y + 1),
            !!(D % 2) && (v === "reverse" ? (A = 1 - A,
            x && (A -= x / d)) : v === "mirror" && (k = o)),
            g = sn(0, 1, A) * d
        }
        const j = m ? {
            done: !1,
            value: l[0]
        } : k.next(g);
        a && (j.value = a(j.value));
        let {done: E} = j;
        !m && u !== null && (E = this.speed >= 0 ? this.currentTime >= f : this.currentTime <= 0);
        const S = this.holdTime === null && (this.state === "finished" || this.state === "running" && E);
        return S && s !== void 0 && (j.value = Ca(l, this.options, s)),
        w && w(j.value),
        S && this.finish(),
        j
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
        const {driver: t=fC, onPlay: n, startTime: r} = this.options;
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
const mC = new Set(["opacity", "clipPath", "filter", "transform"]);
function gC(e, t, n, {delay: r=0, duration: s=300, repeat: i=0, repeatType: o="loop", ease: a="easeInOut", times: l}={}) {
    const u = {
        [t]: n
    };
    l && (u.offset = l);
    const f = py(a, s);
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
const yC = Zc( () => Object.hasOwnProperty.call(Element.prototype, "animate"))
  , Uo = 10
  , vC = 2e4;
function xC(e) {
    return pd(e.type) || e.type === "spring" || !hy(e.ease)
}
function wC(e, t) {
    const n = new Ed({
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
    for (; !r.done && i < vC; )
        r = n.sample(i),
        s.push(r.value),
        i += Uo;
    return {
        times: void 0,
        keyframes: s,
        duration: i - Uo,
        ease: "linear"
    }
}
const Yy = {
    anticipate: Cy,
    backInOut: jy,
    circInOut: Ty
};
function bC(e) {
    return e in Yy
}
class Wh extends $y {
    constructor(t) {
        super(t);
        const {name: n, motionValue: r, element: s, keyframes: i} = this.options;
        this.resolver = new Uy(i, (o, a) => this.onKeyframesResolved(o, a),n,r,s),
        this.resolver.scheduleResolve()
    }
    initPlayback(t, n) {
        let {duration: r=300, times: s, ease: i, type: o, motionValue: a, name: l, startTime: u} = this.options;
        if (!a.owner || !a.owner.current)
            return !1;
        if (typeof i == "string" && Vo() && bC(i) && (i = Yy[i]),
        xC(this.options)) {
            const {onComplete: d, onUpdate: h, motionValue: y, element: v, ...x} = this.options
              , w = wC(t, x);
            t = w.keyframes,
            t.length === 1 && (t[1] = t[0]),
            r = w.duration,
            s = w.times,
            i = w.ease,
            o = "keyframes"
        }
        const f = gC(a.owner.current, l, t, {
            ...this.options,
            duration: r,
            times: s,
            ease: i
        });
        return f.startTime = u ?? this.calcStartTime(),
        this.pendingTimeline ? (Ph(f, this.pendingTimeline),
        this.pendingTimeline = void 0) : f.onfinish = () => {
            const {onComplete: d} = this.options;
            a.set(Ca(t, this.options, n)),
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
                return st;
            const {animation: r} = n;
            Ph(r, t)
        }
        return st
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
              , v = new Ed({
                ...y,
                keyframes: r,
                duration: s,
                type: i,
                ease: o,
                times: a,
                isGenerator: !0
            })
              , x = Jt(this.time);
            u.setWithVelocity(v.sample(x - Uo).value, v.sample(x).value, Uo)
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
        return yC() && r && mC.has(r) && !l && !u && !s && i !== "mirror" && o !== 0 && a !== "inertia"
    }
}
const kC = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , SC = e => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , NC = {
    type: "keyframes",
    duration: .8
}
  , jC = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , CC = (e, {keyframes: t}) => t.length > 2 ? NC : ir.has(e) ? e.startsWith("scale") ? SC(t[1]) : kC : jC;
function EC({when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: s, repeat: i, repeatType: o, repeatDelay: a, from: l, elapsed: u, ...f}) {
    return !!Object.keys(f).length
}
const Td = (e, t, n, r={}, s, i) => o => {
    const a = hd(r, e) || {}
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
    EC(a) || (f = {
        ...f,
        ...CC(e, f)
    }),
    f.duration && (f.duration = Jt(f.duration)),
    f.repeatDelay && (f.repeatDelay = Jt(f.repeatDelay)),
    f.from !== void 0 && (f.keyframes[0] = f.from);
    let d = !1;
    if ((f.type === !1 || f.duration === 0 && !f.repeatDelay) && (f.duration = 0,
    f.delay === 0 && (d = !0)),
    d && !i && t.get() !== void 0) {
        const h = Ca(f.keyframes, a);
        if (h !== void 0)
            return re.update( () => {
                f.onUpdate(h),
                f.onComplete()
            }
            ),
            new KN([])
    }
    return !i && Wh.supports(f) ? new Wh(f) : new Ed(f)
}
;
function TC({protectedKeys: e, needsAnimating: t}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1,
    r
}
function Xy(e, t, {delay: n=0, transitionOverride: r, type: s}={}) {
    var i;
    let {transition: o=e.getDefaultTransition(), transitionEnd: a, ...l} = t;
    r && (o = r);
    const u = []
      , f = s && e.animationState && e.animationState.getState()[s];
    for (const d in l) {
        const h = e.getValue(d, (i = e.latestValues[d]) !== null && i !== void 0 ? i : null)
          , y = l[d];
        if (y === void 0 || f && TC(f, d))
            continue;
        const v = {
            delay: n,
            ...hd(o || {}, d)
        };
        let x = !1;
        if (window.MotionHandoffAnimation) {
            const p = wy(e);
            if (p) {
                const m = window.MotionHandoffAnimation(p, d, re);
                m !== null && (v.startTime = m,
                x = !0)
            }
        }
        Ru(e, d),
        h.start(Td(d, h, y, e.shouldReduceMotion && vy.has(d) ? {
            type: !1
        } : v, e, x));
        const w = h.animation;
        w && u.push(w)
    }
    return a && Promise.all(u).then( () => {
        re.update( () => {
            a && oj(e, a)
        }
        )
    }
    ),
    u
}
function Iu(e, t, n={}) {
    var r;
    const s = ja(e, t, n.type === "exit" ? (r = e.presenceContext) === null || r === void 0 ? void 0 : r.custom : void 0);
    let {transition: i=e.getDefaultTransition() || {}} = s || {};
    n.transitionOverride && (i = n.transitionOverride);
    const o = s ? () => Promise.all(Xy(e, s, n)) : () => Promise.resolve()
      , a = e.variantChildren && e.variantChildren.size ? (u=0) => {
        const {delayChildren: f=0, staggerChildren: d, staggerDirection: h} = i;
        return PC(e, t, f + u, d, h, n)
    }
    : () => Promise.resolve()
      , {when: l} = i;
    if (l) {
        const [u,f] = l === "beforeChildren" ? [o, a] : [a, o];
        return u().then( () => f())
    } else
        return Promise.all([o(), a(n.delay)])
}
function PC(e, t, n=0, r=0, s=1, i) {
    const o = []
      , a = (e.variantChildren.size - 1) * r
      , l = s === 1 ? (u=0) => u * r : (u=0) => a - u * r;
    return Array.from(e.variantChildren).sort(RC).forEach( (u, f) => {
        u.notify("AnimationStart", t),
        o.push(Iu(u, t, {
            ...i,
            delay: n + l(f)
        }).then( () => u.notify("AnimationComplete", t)))
    }
    ),
    Promise.all(o)
}
function RC(e, t) {
    return e.sortNodePosition(t)
}
function _C(e, t, n={}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const s = t.map(i => Iu(e, i, n));
        r = Promise.all(s)
    } else if (typeof t == "string")
        r = Iu(e, t, n);
    else {
        const s = typeof t == "function" ? ja(e, t, n.custom) : t;
        r = Promise.all(Xy(e, s, n))
    }
    return r.then( () => {
        e.notify("AnimationComplete", t)
    }
    )
}
const AC = td.length;
function Qy(e) {
    if (!e)
        return;
    if (!e.isControllingVariants) {
        const n = e.parent ? Qy(e.parent) || {} : {};
        return e.props.initial !== void 0 && (n.initial = e.props.initial),
        n
    }
    const t = {};
    for (let n = 0; n < AC; n++) {
        const r = td[n]
          , s = e.props[r];
        (Js(s) || s === !1) && (t[r] = s)
    }
    return t
}
const LC = [...ed].reverse()
  , DC = ed.length;
function OC(e) {
    return t => Promise.all(t.map( ({animation: n, options: r}) => _C(e, n, r)))
}
function MC(e) {
    let t = OC(e)
      , n = Kh()
      , r = !0;
    const s = l => (u, f) => {
        var d;
        const h = ja(e, f, l === "exit" ? (d = e.presenceContext) === null || d === void 0 ? void 0 : d.custom : void 0);
        if (h) {
            const {transition: y, transitionEnd: v, ...x} = h;
            u = {
                ...u,
                ...x,
                ...v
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
          , f = Qy(e.parent) || {}
          , d = []
          , h = new Set;
        let y = {}
          , v = 1 / 0;
        for (let w = 0; w < DC; w++) {
            const p = LC[w]
              , m = n[p]
              , g = u[p] !== void 0 ? u[p] : f[p]
              , k = Js(g)
              , j = p === l ? m.isActive : null;
            j === !1 && (v = w);
            let E = g === f[p] && g !== u[p] && k;
            if (E && r && e.manuallyAnimateOnMount && (E = !1),
            m.protectedKeys = {
                ...y
            },
            !m.isActive && j === null || !g && !m.prevProp || Sa(g) || typeof g == "boolean")
                continue;
            const S = IC(m.prevProp, g);
            let C = S || p === l && m.isActive && !E && k || w > v && k
              , D = !1;
            const A = Array.isArray(g) ? g : [g];
            let Y = A.reduce(s(p), {});
            j === !1 && (Y = {});
            const {prevResolvedValues: we={}} = m
              , pe = {
                ...we,
                ...Y
            }
              , me = U => {
                C = !0,
                h.has(U) && (D = !0,
                h.delete(U)),
                m.needsAnimating[U] = !0;
                const R = e.getValue(U);
                R && (R.liveStyle = !1)
            }
            ;
            for (const U in pe) {
                const R = Y[U]
                  , M = we[U];
                if (y.hasOwnProperty(U))
                    continue;
                let _ = !1;
                Eu(R) && Eu(M) ? _ = !cy(R, M) : _ = R !== M,
                _ ? R != null ? me(U) : h.add(U) : R !== void 0 && h.has(U) ? me(U) : m.protectedKeys[U] = !0
            }
            m.prevProp = g,
            m.prevResolvedValues = Y,
            m.isActive && (y = {
                ...y,
                ...Y
            }),
            r && e.blockInitialAnimation && (C = !1),
            C && (!(E && S) || D) && d.push(...A.map(U => ({
                animation: U,
                options: {
                    type: p
                }
            })))
        }
        if (h.size) {
            const w = {};
            h.forEach(p => {
                const m = e.getBaseTarget(p)
                  , g = e.getValue(p);
                g && (g.liveStyle = !0),
                w[p] = m ?? null
            }
            ),
            d.push({
                animation: w
            })
        }
        let x = !!d.length;
        return r && (u.initial === !1 || u.initial === u.animate) && !e.manuallyAnimateOnMount && (x = !1),
        r = !1,
        x ? t(d) : Promise.resolve()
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
            n = Kh(),
            r = !0
        }
    }
}
function IC(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !cy(t, e) : !1
}
function In(e=!1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function Kh() {
    return {
        animate: In(!0),
        whileInView: In(),
        whileHover: In(),
        whileTap: In(),
        whileDrag: In(),
        whileFocus: In(),
        exit: In()
    }
}
class On {
    constructor(t) {
        this.isMounted = !1,
        this.node = t
    }
    update() {}
}
class FC extends On {
    constructor(t) {
        super(t),
        t.animationState || (t.animationState = MC(t))
    }
    updateAnimationControlsSubscription() {
        const {animate: t} = this.node.getProps();
        Sa(t) && (this.unmountControls = t.subscribe(this.node))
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
let VC = 0;
class BC extends On {
    constructor() {
        super(...arguments),
        this.id = VC++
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
const zC = {
    animation: {
        Feature: FC
    },
    exit: {
        Feature: BC
    }
};
function ni(e, t, n, r={
    passive: !0
}) {
    return e.addEventListener(t, n, r),
    () => e.removeEventListener(t, n)
}
function gi(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
const UC = e => t => gd(t) && e(t, gi(t));
function Rs(e, t, n, r) {
    return ni(e, t, UC(n), r)
}
const qh = (e, t) => Math.abs(e - t);
function $C(e, t) {
    const n = qh(e.x, t.x)
      , r = qh(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
class Jy {
    constructor(t, n, {transformPagePoint: r, contextWindow: s, dragSnapToOrigin: i=!1}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const d = ml(this.lastMoveEventInfo, this.history)
              , h = this.startEvent !== null
              , y = $C(d.offset, {
                x: 0,
                y: 0
            }) >= 3;
            if (!h && !y)
                return;
            const {point: v} = d
              , {timestamp: x} = Te;
            this.history.push({
                ...v,
                timestamp: x
            });
            const {onStart: w, onMove: p} = this.handlers;
            h || (w && w(this.lastMoveEvent, d),
            this.startEvent = this.lastMoveEvent),
            p && p(this.lastMoveEvent, d)
        }
        ,
        this.handlePointerMove = (d, h) => {
            this.lastMoveEvent = d,
            this.lastMoveEventInfo = pl(h, this.transformPagePoint),
            re.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (d, h) => {
            this.end();
            const {onEnd: y, onSessionEnd: v, resumeAnimation: x} = this.handlers;
            if (this.dragSnapToOrigin && x && x(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const w = ml(d.type === "pointercancel" ? this.lastMoveEventInfo : pl(h, this.transformPagePoint), this.history);
            this.startEvent && y && y(d, w),
            v && v(d, w)
        }
        ,
        !gd(t))
            return;
        this.dragSnapToOrigin = i,
        this.handlers = n,
        this.transformPagePoint = r,
        this.contextWindow = s || window;
        const o = gi(t)
          , a = pl(o, this.transformPagePoint)
          , {point: l} = a
          , {timestamp: u} = Te;
        this.history = [{
            ...l,
            timestamp: u
        }];
        const {onSessionStart: f} = n;
        f && f(t, ml(a, this.history)),
        this.removeListeners = mi(Rs(this.contextWindow, "pointermove", this.handlePointerMove), Rs(this.contextWindow, "pointerup", this.handlePointerUp), Rs(this.contextWindow, "pointercancel", this.handlePointerUp))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(),
        Pn(this.updatePoint)
    }
}
function pl(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}
function Gh(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}
function ml({point: e}, t) {
    return {
        point: e,
        delta: Gh(e, Zy(t)),
        offset: Gh(e, HC(t)),
        velocity: WC(t, .1)
    }
}
function HC(e) {
    return e[0]
}
function Zy(e) {
    return e[e.length - 1]
}
function WC(e, t) {
    if (e.length < 2)
        return {
            x: 0,
            y: 0
        };
    let n = e.length - 1
      , r = null;
    const s = Zy(e);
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
const ev = 1e-4
  , KC = 1 - ev
  , qC = 1 + ev
  , tv = .01
  , GC = 0 - tv
  , YC = 0 + tv;
function ot(e) {
    return e.max - e.min
}
function XC(e, t, n) {
    return Math.abs(e - t) <= n
}
function Yh(e, t, n, r=.5) {
    e.origin = r,
    e.originPoint = ae(t.min, t.max, e.origin),
    e.scale = ot(n) / ot(t),
    e.translate = ae(n.min, n.max, e.origin) - e.originPoint,
    (e.scale >= KC && e.scale <= qC || isNaN(e.scale)) && (e.scale = 1),
    (e.translate >= GC && e.translate <= YC || isNaN(e.translate)) && (e.translate = 0)
}
function _s(e, t, n, r) {
    Yh(e.x, t.x, n.x, r ? r.originX : void 0),
    Yh(e.y, t.y, n.y, r ? r.originY : void 0)
}
function Xh(e, t, n) {
    e.min = n.min + t.min,
    e.max = e.min + ot(t)
}
function QC(e, t, n) {
    Xh(e.x, t.x, n.x),
    Xh(e.y, t.y, n.y)
}
function Qh(e, t, n) {
    e.min = t.min - n.min,
    e.max = e.min + ot(t)
}
function As(e, t, n) {
    Qh(e.x, t.x, n.x),
    Qh(e.y, t.y, n.y)
}
function JC(e, {min: t, max: n}, r) {
    return t !== void 0 && e < t ? e = r ? ae(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? ae(n, e, r.max) : Math.min(e, n)),
    e
}
function Jh(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}
function ZC(e, {top: t, left: n, bottom: r, right: s}) {
    return {
        x: Jh(e.x, n, s),
        y: Jh(e.y, t, r)
    }
}
function Zh(e, t) {
    let n = t.min - e.min
      , r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n,r] = [r, n]),
    {
        min: n,
        max: r
    }
}
function eE(e, t) {
    return {
        x: Zh(e.x, t.x),
        y: Zh(e.y, t.y)
    }
}
function tE(e, t) {
    let n = .5;
    const r = ot(e)
      , s = ot(t);
    return s > r ? n = Hr(t.min, t.max - r, e.min) : r > s && (n = Hr(e.min, e.max - s, t.min)),
    sn(0, 1, n)
}
function nE(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
}
const Fu = .35;
function rE(e=Fu) {
    return e === !1 ? e = 0 : e === !0 && (e = Fu),
    {
        x: ep(e, "left", "right"),
        y: ep(e, "top", "bottom")
    }
}
function ep(e, t, n) {
    return {
        min: tp(e, t),
        max: tp(e, n)
    }
}
function tp(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const np = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , jr = () => ({
    x: np(),
    y: np()
})
  , rp = () => ({
    min: 0,
    max: 0
})
  , ye = () => ({
    x: rp(),
    y: rp()
});
function ht(e) {
    return [e("x"), e("y")]
}
function nv({top: e, left: t, right: n, bottom: r}) {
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
function sE({x: e, y: t}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}
function iE(e, t) {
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
function gl(e) {
    return e === void 0 || e === 1
}
function Vu({scale: e, scaleX: t, scaleY: n}) {
    return !gl(e) || !gl(t) || !gl(n)
}
function Bn(e) {
    return Vu(e) || rv(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}
function rv(e) {
    return sp(e.x) || sp(e.y)
}
function sp(e) {
    return e && e !== "0%"
}
function $o(e, t, n) {
    const r = e - n
      , s = t * r;
    return n + s
}
function ip(e, t, n, r, s) {
    return s !== void 0 && (e = $o(e, s, r)),
    $o(e, n, r) + t
}
function Bu(e, t=0, n=1, r, s) {
    e.min = ip(e.min, t, n, r, s),
    e.max = ip(e.max, t, n, r, s)
}
function sv(e, {x: t, y: n}) {
    Bu(e.x, t.translate, t.scale, t.originPoint),
    Bu(e.y, n.translate, n.scale, n.originPoint)
}
const op = .999999999999
  , ap = 1.0000000000001;
function oE(e, t, n, r=!1) {
    const s = n.length;
    if (!s)
        return;
    t.x = t.y = 1;
    let i, o;
    for (let a = 0; a < s; a++) {
        i = n[a],
        o = i.projectionDelta;
        const {visualElement: l} = i.options;
        l && l.props.style && l.props.style.display === "contents" || (r && i.options.layoutScroll && i.scroll && i !== i.root && Er(e, {
            x: -i.scroll.offset.x,
            y: -i.scroll.offset.y
        }),
        o && (t.x *= o.x.scale,
        t.y *= o.y.scale,
        sv(e, o)),
        r && Bn(i.latestValues) && Er(e, i.latestValues))
    }
    t.x < ap && t.x > op && (t.x = 1),
    t.y < ap && t.y > op && (t.y = 1)
}
function Cr(e, t) {
    e.min = e.min + t,
    e.max = e.max + t
}
function lp(e, t, n, r, s=.5) {
    const i = ae(e.min, e.max, s);
    Bu(e, t, n, i, r)
}
function Er(e, t) {
    lp(e.x, t.x, t.scaleX, t.scale, t.originX),
    lp(e.y, t.y, t.scaleY, t.scale, t.originY)
}
function iv(e, t) {
    return nv(iE(e.getBoundingClientRect(), t))
}
function aE(e, t, n) {
    const r = iv(e, n)
      , {scroll: s} = t;
    return s && (Cr(r.x, s.offset.x),
    Cr(r.y, s.offset.y)),
    r
}
const ov = ({current: e}) => e ? e.ownerDocument.defaultView : null
  , lE = new WeakMap;
class uE {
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
        this.elastic = ye(),
        this.visualElement = t
    }
    start(t, {snapToCursor: n=!1}={}) {
        const {presenceContext: r} = this.visualElement;
        if (r && r.isPresent === !1)
            return;
        const s = f => {
            const {dragSnapToOrigin: d} = this.getProps();
            d ? this.pauseAnimation() : this.stopAnimation(),
            n && this.snapToCursor(gi(f).point)
        }
          , i = (f, d) => {
            const {drag: h, dragPropagation: y, onDragStart: v} = this.getProps();
            if (h && !y && (this.openDragLock && this.openDragLock(),
            this.openDragLock = tj(h),
            !this.openDragLock))
                return;
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            ht(w => {
                let p = this.getAxisMotionValue(w).get() || 0;
                if (Bt.test(p)) {
                    const {projection: m} = this.visualElement;
                    if (m && m.layout) {
                        const g = m.layout.layoutBox[w];
                        g && (p = ot(g) * (parseFloat(p) / 100))
                    }
                }
                this.originPoint[w] = p
            }
            ),
            v && re.postRender( () => v(f, d)),
            Ru(this.visualElement, "transform");
            const {animationState: x} = this.visualElement;
            x && x.setActive("whileDrag", !0)
        }
          , o = (f, d) => {
            const {dragPropagation: h, dragDirectionLock: y, onDirectionLock: v, onDrag: x} = this.getProps();
            if (!h && !this.openDragLock)
                return;
            const {offset: w} = d;
            if (y && this.currentDirection === null) {
                this.currentDirection = cE(w),
                this.currentDirection !== null && v && v(this.currentDirection);
                return
            }
            this.updateAxis("x", d.point, w),
            this.updateAxis("y", d.point, w),
            this.visualElement.render(),
            x && x(f, d)
        }
          , a = (f, d) => this.stop(f, d)
          , l = () => ht(f => {
            var d;
            return this.getAnimationState(f) === "paused" && ((d = this.getAxisMotionValue(f).animation) === null || d === void 0 ? void 0 : d.play())
        }
        )
          , {dragSnapToOrigin: u} = this.getProps();
        this.panSession = new Jy(t,{
            onSessionStart: s,
            onStart: i,
            onMove: o,
            onSessionEnd: a,
            resumeAnimation: l
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: u,
            contextWindow: ov(this.visualElement)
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
        i && re.postRender( () => i(t, n))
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
        this.constraints && this.constraints[t] && (o = JC(o, this.constraints[t], this.elastic[t])),
        i.set(o)
    }
    resolveConstraints() {
        var t;
        const {dragConstraints: n, dragElastic: r} = this.getProps()
          , s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (t = this.visualElement.projection) === null || t === void 0 ? void 0 : t.layout
          , i = this.constraints;
        n && Sr(n) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : n && s ? this.constraints = ZC(s.layoutBox, n) : this.constraints = !1,
        this.elastic = rE(r),
        i !== this.constraints && s && this.constraints && !this.hasMutatedConstraints && ht(o => {
            this.constraints !== !1 && this.getAxisMotionValue(o) && (this.constraints[o] = nE(s.layoutBox[o], this.constraints[o]))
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
        const i = aE(r, s.root, this.visualElement.getTransformPagePoint());
        let o = eE(s.layout.layoutBox, i);
        if (n) {
            const a = n(sE(o));
            this.hasMutatedConstraints = !!a,
            a && (o = nv(a))
        }
        return o
    }
    startAnimation(t) {
        const {drag: n, dragMomentum: r, dragElastic: s, dragTransition: i, dragSnapToOrigin: o, onDragTransitionEnd: a} = this.getProps()
          , l = this.constraints || {}
          , u = ht(f => {
            if (!Ui(f, n, this.currentDirection))
                return;
            let d = l && l[f] || {};
            o && (d = {
                min: 0,
                max: 0
            });
            const h = s ? 200 : 1e6
              , y = s ? 40 : 1e7
              , v = {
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
            return this.startAxisValueAnimation(f, v)
        }
        );
        return Promise.all(u).then(a)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return Ru(this.visualElement, t),
        r.start(Td(t, r, 0, n, this.visualElement, !1))
    }
    stopAnimation() {
        ht(t => this.getAxisMotionValue(t).stop())
    }
    pauseAnimation() {
        ht(t => {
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
        ht(n => {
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
        ht(o => {
            const a = this.getAxisMotionValue(o);
            if (a && this.constraints !== !1) {
                const l = a.get();
                s[o] = tE({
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
        ht(o => {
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
        lE.set(this.visualElement, this);
        const t = this.visualElement.current
          , n = Rs(t, "pointerdown", l => {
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
        re.read(r);
        const o = ni(window, "resize", () => this.scalePositionWithinConstraints())
          , a = s.addEventListener("didUpdate", ({delta: l, hasLayoutChanged: u}) => {
            this.isDragging && u && (ht(f => {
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
          , {drag: n=!1, dragDirectionLock: r=!1, dragPropagation: s=!1, dragConstraints: i=!1, dragElastic: o=Fu, dragMomentum: a=!0} = t;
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
function cE(e, t=10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"),
    n
}
class dE extends On {
    constructor(t) {
        super(t),
        this.removeGroupControls = st,
        this.removeListeners = st,
        this.controls = new uE(t)
    }
    mount() {
        const {dragControls: t} = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || st
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners()
    }
}
const up = e => (t, n) => {
    e && re.postRender( () => e(t, n))
}
;
class fE extends On {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = st
    }
    onPointerDown(t) {
        this.session = new Jy(t,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: ov(this.node)
        })
    }
    createPanHandlers() {
        const {onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: s} = this.node.getProps();
        return {
            onSessionStart: up(t),
            onStart: up(n),
            onMove: r,
            onEnd: (i, o) => {
                delete this.session,
                s && re.postRender( () => s(i, o))
            }
        }
    }
    mount() {
        this.removePointerDownListener = Rs(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
const ao = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
};
function cp(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const fs = {
    correct: (e, t) => {
        if (!t.target)
            return e;
        if (typeof e == "string")
            if (V.test(e))
                e = parseFloat(e);
            else
                return e;
        const n = cp(e, t.target.x)
          , r = cp(e, t.target.y);
        return `${n}% ${r}%`
    }
}
  , hE = {
    correct: (e, {treeScale: t, projectionDelta: n}) => {
        const r = e
          , s = Rn.parse(e);
        if (s.length > 5)
            return r;
        const i = Rn.createTransformer(e)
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
class pE extends b.Component {
    componentDidMount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: s} = this.props
          , {projection: i} = t;
        DN(mE),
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
        ao.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {layoutDependency: n, visualElement: r, drag: s, isPresent: i} = this.props
          , o = r.projection;
        return o && (o.isPresent = i,
        s || t.layoutDependency !== n || n === void 0 ? o.willUpdate() : this.safeToRemove(),
        t.isPresent !== i && (i ? o.promote() : o.relegate() || re.postRender( () => {
            const a = o.getStack();
            (!a || !a.members.length) && this.safeToRemove()
        }
        ))),
        null
    }
    componentDidUpdate() {
        const {projection: t} = this.props.visualElement;
        t && (t.root.didUpdate(),
        rd.postRender( () => {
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
function av(e) {
    const [t,n] = $g()
      , r = b.useContext(Yc);
    return c.jsx(pE, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: b.useContext(Qg),
        isPresent: t,
        safeToRemove: n
    })
}
const mE = {
    borderRadius: {
        ...fs,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: fs,
    borderTopRightRadius: fs,
    borderBottomLeftRadius: fs,
    borderBottomRightRadius: fs,
    boxShadow: hE
};
function gE(e, t, n) {
    const r = Fe(e) ? e : ei(e);
    return r.start(Td("", r, t, n)),
    r.animation
}
function yE(e) {
    return e instanceof SVGElement && e.tagName !== "svg"
}
const vE = (e, t) => e.depth - t.depth;
class xE {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(t) {
        yd(this.children, t),
        this.isDirty = !0
    }
    remove(t) {
        vd(this.children, t),
        this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(vE),
        this.isDirty = !1,
        this.children.forEach(t)
    }
}
function wE(e, t) {
    const n = zt.now()
      , r = ({timestamp: s}) => {
        const i = s - n;
        i >= t && (Pn(r),
        e(i - t))
    }
    ;
    return re.read(r, !0),
    () => Pn(r)
}
const lv = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"]
  , bE = lv.length
  , dp = e => typeof e == "string" ? parseFloat(e) : e
  , fp = e => typeof e == "number" || V.test(e);
function kE(e, t, n, r, s, i) {
    s ? (e.opacity = ae(0, n.opacity !== void 0 ? n.opacity : 1, SE(r)),
    e.opacityExit = ae(t.opacity !== void 0 ? t.opacity : 1, 0, NE(r))) : i && (e.opacity = ae(t.opacity !== void 0 ? t.opacity : 1, n.opacity !== void 0 ? n.opacity : 1, r));
    for (let o = 0; o < bE; o++) {
        const a = `border${lv[o]}Radius`;
        let l = hp(t, a)
          , u = hp(n, a);
        if (l === void 0 && u === void 0)
            continue;
        l || (l = 0),
        u || (u = 0),
        l === 0 || u === 0 || fp(l) === fp(u) ? (e[a] = Math.max(ae(dp(l), dp(u), r), 0),
        (Bt.test(u) || Bt.test(l)) && (e[a] += "%")) : e[a] = u
    }
    (t.rotate || n.rotate) && (e.rotate = ae(t.rotate || 0, n.rotate || 0, r))
}
function hp(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const SE = uv(0, .5, Ey)
  , NE = uv(.5, .95, st);
function uv(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(Hr(e, t, r))
}
function pp(e, t) {
    e.min = t.min,
    e.max = t.max
}
function ft(e, t) {
    pp(e.x, t.x),
    pp(e.y, t.y)
}
function mp(e, t) {
    e.translate = t.translate,
    e.scale = t.scale,
    e.originPoint = t.originPoint,
    e.origin = t.origin
}
function gp(e, t, n, r, s) {
    return e -= t,
    e = $o(e, 1 / n, r),
    s !== void 0 && (e = $o(e, 1 / s, r)),
    e
}
function jE(e, t=0, n=1, r=.5, s, i=e, o=e) {
    if (Bt.test(t) && (t = parseFloat(t),
    t = ae(o.min, o.max, t / 100) - o.min),
    typeof t != "number")
        return;
    let a = ae(i.min, i.max, r);
    e === i && (a -= t),
    e.min = gp(e.min, t, n, a, s),
    e.max = gp(e.max, t, n, a, s)
}
function yp(e, t, [n,r,s], i, o) {
    jE(e, t[n], t[r], t[s], t.scale, i, o)
}
const CE = ["x", "scaleX", "originX"]
  , EE = ["y", "scaleY", "originY"];
function vp(e, t, n, r) {
    yp(e.x, t, CE, n ? n.x : void 0, r ? r.x : void 0),
    yp(e.y, t, EE, n ? n.y : void 0, r ? r.y : void 0)
}
function xp(e) {
    return e.translate === 0 && e.scale === 1
}
function cv(e) {
    return xp(e.x) && xp(e.y)
}
function wp(e, t) {
    return e.min === t.min && e.max === t.max
}
function TE(e, t) {
    return wp(e.x, t.x) && wp(e.y, t.y)
}
function bp(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}
function dv(e, t) {
    return bp(e.x, t.x) && bp(e.y, t.y)
}
function kp(e) {
    return ot(e.x) / ot(e.y)
}
function Sp(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}
class PE {
    constructor() {
        this.members = []
    }
    add(t) {
        yd(this.members, t),
        t.scheduleRender()
    }
    remove(t) {
        if (vd(this.members, t),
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
function RE(e, t, n) {
    let r = "";
    const s = e.x.translate / t.x
      , i = e.y.translate / t.y
      , o = (n == null ? void 0 : n.z) || 0;
    if ((s || i || o) && (r = `translate3d(${s}px, ${i}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n) {
        const {transformPerspective: u, rotate: f, rotateX: d, rotateY: h, skewX: y, skewY: v} = n;
        u && (r = `perspective(${u}px) ${r}`),
        f && (r += `rotate(${f}deg) `),
        d && (r += `rotateX(${d}deg) `),
        h && (r += `rotateY(${h}deg) `),
        y && (r += `skewX(${y}deg) `),
        v && (r += `skewY(${v}deg) `)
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
  , yl = ["", "X", "Y", "Z"]
  , _E = {
    visibility: "hidden"
}
  , Np = 1e3;
let AE = 0;
function vl(e, t, n, r) {
    const {latestValues: s} = t;
    s[e] && (n[e] = s[e],
    t.setStaticValue(e, 0),
    r && (r[e] = 0))
}
function fv(e) {
    if (e.hasCheckedOptimisedAppear = !0,
    e.root === e)
        return;
    const {visualElement: t} = e.options;
    if (!t)
        return;
    const n = wy(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
        const {layout: s, layoutId: i} = e.options;
        window.MotionCancelOptimisedAnimation(n, "transform", re, !(s || i))
    }
    const {parent: r} = e;
    r && !r.hasCheckedOptimisedAppear && fv(r)
}
function hv({attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: s}) {
    return class {
        constructor(o={}, a=t == null ? void 0 : t()) {
            this.id = AE++,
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
                this.nodes.forEach(OE),
                this.nodes.forEach(BE),
                this.nodes.forEach(zE),
                this.nodes.forEach(ME),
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
            this.root === this && (this.nodes = new xE)
        }
        addEventListener(o, a) {
            return this.eventHandlers.has(o) || this.eventHandlers.set(o, new xd),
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
            this.isSVG = yE(o),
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
                    d = wE(h, 250),
                    ao.hasAnimatedSinceResize && (ao.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(Cp))
                }
                )
            }
            l && this.root.registerSharedNode(l, this),
            this.options.animate !== !1 && f && (l || u) && this.addEventListener("didUpdate", ({delta: d, hasLayoutChanged: h, hasRelativeTargetChanged: y, layout: v}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                const x = this.options.transition || f.getDefaultTransition() || KE
                  , {onLayoutAnimationStart: w, onLayoutAnimationComplete: p} = f.getProps()
                  , m = !this.targetLayout || !dv(this.targetLayout, v) || y
                  , g = !h && y;
                if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || g || h && (m || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0),
                    this.setAnimationOrigin(d, g);
                    const k = {
                        ...hd(x, "layout"),
                        onPlay: w,
                        onComplete: p
                    };
                    (f.shouldReduceMotion || this.options.layoutRoot) && (k.delay = 0,
                    k.type = !1),
                    this.startAnimation(k)
                } else
                    h || Cp(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = v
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
            this.nodes && this.nodes.forEach(UE),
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
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && fv(this),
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
                this.nodes.forEach(jp);
                return
            }
            this.isUpdating || this.nodes.forEach(FE),
            this.isUpdating = !1,
            this.nodes.forEach(VE),
            this.nodes.forEach(LE),
            this.nodes.forEach(DE),
            this.clearAllSnapshots();
            const a = zt.now();
            Te.delta = sn(0, 1e3 / 60, a - Te.timestamp),
            Te.timestamp = a,
            Te.isProcessing = !0,
            ll.update.process(Te),
            ll.preRender.process(Te),
            ll.render.process(Te),
            Te.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            rd.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(IE),
            this.sharedNodes.forEach($E)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            re.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            re.postRender( () => {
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
            this.layoutCorrected = ye(),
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
              , a = this.projectionDelta && !cv(this.projectionDelta)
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
            qE(l),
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
                return ye();
            const l = a.measureViewportBox();
            if (!(((o = this.scroll) === null || o === void 0 ? void 0 : o.wasRoot) || this.path.some(GE))) {
                const {scroll: f} = this.root;
                f && (Cr(l.x, f.offset.x),
                Cr(l.y, f.offset.y))
            }
            return l
        }
        removeElementScroll(o) {
            var a;
            const l = ye();
            if (ft(l, o),
            !((a = this.scroll) === null || a === void 0) && a.wasRoot)
                return l;
            for (let u = 0; u < this.path.length; u++) {
                const f = this.path[u]
                  , {scroll: d, options: h} = f;
                f !== this.root && d && h.layoutScroll && (d.wasRoot && ft(l, o),
                Cr(l.x, d.offset.x),
                Cr(l.y, d.offset.y))
            }
            return l
        }
        applyTransform(o, a=!1) {
            const l = ye();
            ft(l, o);
            for (let u = 0; u < this.path.length; u++) {
                const f = this.path[u];
                !a && f.options.layoutScroll && f.scroll && f !== f.root && Er(l, {
                    x: -f.scroll.offset.x,
                    y: -f.scroll.offset.y
                }),
                Bn(f.latestValues) && Er(l, f.latestValues)
            }
            return Bn(this.latestValues) && Er(l, this.latestValues),
            l
        }
        removeTransform(o) {
            const a = ye();
            ft(a, o);
            for (let l = 0; l < this.path.length; l++) {
                const u = this.path[l];
                if (!u.instance || !Bn(u.latestValues))
                    continue;
                Vu(u.latestValues) && u.updateSnapshot();
                const f = ye()
                  , d = u.measurePageBox();
                ft(f, d),
                vp(a, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, f)
            }
            return Bn(this.latestValues) && vp(a, this.latestValues),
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
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Te.timestamp && this.relativeParent.resolveTargetDelta(!0)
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
                if (this.resolvedRelativeTargetAt = Te.timestamp,
                !this.targetDelta && !this.relativeTarget) {
                    const y = this.getClosestProjectingParent();
                    y && y.layout && this.animationProgress !== 1 ? (this.relativeParent = y,
                    this.forceRelativeParentToResolveTarget(),
                    this.relativeTarget = ye(),
                    this.relativeTargetOrigin = ye(),
                    As(this.relativeTargetOrigin, this.layout.layoutBox, y.layout.layoutBox),
                    ft(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                }
                if (!(!this.relativeTarget && !this.targetDelta)) {
                    if (this.target || (this.target = ye(),
                    this.targetWithTransforms = ye()),
                    this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
                    QC(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : ft(this.target, this.layout.layoutBox),
                    sv(this.target, this.targetDelta)) : ft(this.target, this.layout.layoutBox),
                    this.attemptToResolveRelativeTarget) {
                        this.attemptToResolveRelativeTarget = !1;
                        const y = this.getClosestProjectingParent();
                        y && !!y.resumingFrom == !!this.resumingFrom && !y.options.layoutScroll && y.target && this.animationProgress !== 1 ? (this.relativeParent = y,
                        this.forceRelativeParentToResolveTarget(),
                        this.relativeTarget = ye(),
                        this.relativeTargetOrigin = ye(),
                        As(this.relativeTargetOrigin, this.target, y.target),
                        ft(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                    }
                    xs && zn.resolvedTargetDeltas++
                }
            }
        }
        getClosestProjectingParent() {
            if (!(!this.parent || Vu(this.parent.latestValues) || rv(this.parent.latestValues)))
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
            this.resolvedRelativeTargetAt === Te.timestamp && (u = !1),
            u)
                return;
            const {layout: f, layoutId: d} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(f || d))
                return;
            ft(this.layoutCorrected, this.layout.layoutBox);
            const h = this.treeScale.x
              , y = this.treeScale.y;
            oE(this.layoutCorrected, this.treeScale, this.path, l),
            a.layout && !a.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (a.target = a.layout.layoutBox,
            a.targetWithTransforms = ye());
            const {target: v} = a;
            if (!v) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (mp(this.prevProjectionDelta.x, this.projectionDelta.x),
            mp(this.prevProjectionDelta.y, this.projectionDelta.y)),
            _s(this.projectionDelta, this.layoutCorrected, v, this.latestValues),
            (this.treeScale.x !== h || this.treeScale.y !== y || !Sp(this.projectionDelta.x, this.prevProjectionDelta.x) || !Sp(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", v)),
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
            this.prevProjectionDelta = jr(),
            this.projectionDelta = jr(),
            this.projectionDeltaWithTransform = jr()
        }
        setAnimationOrigin(o, a=!1) {
            const l = this.snapshot
              , u = l ? l.latestValues : {}
              , f = {
                ...this.latestValues
            }
              , d = jr();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !a;
            const h = ye()
              , y = l ? l.source : void 0
              , v = this.layout ? this.layout.source : void 0
              , x = y !== v
              , w = this.getStack()
              , p = !w || w.members.length <= 1
              , m = !!(x && !p && this.options.crossfade === !0 && !this.path.some(WE));
            this.animationProgress = 0;
            let g;
            this.mixTargetDelta = k => {
                const j = k / 1e3;
                Ep(d.x, o.x, j),
                Ep(d.y, o.y, j),
                this.setTargetDelta(d),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (As(h, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                HE(this.relativeTarget, this.relativeTargetOrigin, h, j),
                g && TE(this.relativeTarget, g) && (this.isProjectionDirty = !1),
                g || (g = ye()),
                ft(g, this.relativeTarget)),
                x && (this.animationValues = f,
                kE(f, u, this.latestValues, j, m, p)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = j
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
            this.pendingAnimation = re.update( () => {
                ao.hasAnimatedSinceResize = !0,
                this.currentAnimation = gE(0, Np, {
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
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Np),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            const o = this.getLead();
            let {targetWithTransforms: a, target: l, layout: u, latestValues: f} = o;
            if (!(!a || !l || !u)) {
                if (this !== o && this.layout && u && pv(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
                    l = this.target || ye();
                    const d = ot(this.layout.layoutBox.x);
                    l.x.min = o.target.x.min,
                    l.x.max = l.x.min + d;
                    const h = ot(this.layout.layoutBox.y);
                    l.y.min = o.target.y.min,
                    l.y.max = l.y.min + h
                }
                ft(a, l),
                Er(a, f),
                _s(this.projectionDeltaWithTransform, this.layoutCorrected, a, f)
            }
        }
        registerSharedNode(o, a) {
            this.sharedNodes.has(o) || this.sharedNodes.set(o, new PE),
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
            l.z && vl("z", o, u, this.animationValues);
            for (let f = 0; f < yl.length; f++)
                vl(`rotate${yl[f]}`, o, u, this.animationValues),
                vl(`skew${yl[f]}`, o, u, this.animationValues);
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
                return _E;
            const u = {
                visibility: ""
            }
              , f = this.getTransformTemplate();
            if (this.needsReset)
                return this.needsReset = !1,
                u.opacity = "",
                u.pointerEvents = io(o == null ? void 0 : o.pointerEvents) || "",
                u.transform = f ? f(this.latestValues, "") : "none",
                u;
            const d = this.getLead();
            if (!this.projectionDelta || !this.layout || !d.target) {
                const x = {};
                return this.options.layoutId && (x.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1,
                x.pointerEvents = io(o == null ? void 0 : o.pointerEvents) || ""),
                this.hasProjected && !Bn(this.latestValues) && (x.transform = f ? f({}, "") : "none",
                this.hasProjected = !1),
                x
            }
            const h = d.animationValues || d.latestValues;
            this.applyTransformsToTarget(),
            u.transform = RE(this.projectionDeltaWithTransform, this.treeScale, h),
            f && (u.transform = f(h, u.transform));
            const {x: y, y: v} = this.projectionDelta;
            u.transformOrigin = `${y.origin * 100}% ${v.origin * 100}% 0`,
            d.animationValues ? u.opacity = d === this ? (l = (a = h.opacity) !== null && a !== void 0 ? a : this.latestValues.opacity) !== null && l !== void 0 ? l : 1 : this.preserveOpacity ? this.latestValues.opacity : h.opacityExit : u.opacity = d === this ? h.opacity !== void 0 ? h.opacity : "" : h.opacityExit !== void 0 ? h.opacityExit : 0;
            for (const x in Fo) {
                if (h[x] === void 0)
                    continue;
                const {correct: w, applyTo: p} = Fo[x]
                  , m = u.transform === "none" ? h[x] : w(h[x], d);
                if (p) {
                    const g = p.length;
                    for (let k = 0; k < g; k++)
                        u[p[k]] = m
                } else
                    u[x] = m
            }
            return this.options.layoutId && (u.pointerEvents = d === this ? io(o == null ? void 0 : o.pointerEvents) || "" : "none"),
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
            this.root.nodes.forEach(jp),
            this.root.sharedNodes.clear()
        }
    }
}
function LE(e) {
    e.updateLayout()
}
function DE(e) {
    var t;
    const n = ((t = e.resumeFrom) === null || t === void 0 ? void 0 : t.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
        const {layoutBox: r, measuredBox: s} = e.layout
          , {animationType: i} = e.options
          , o = n.source !== e.layout.source;
        i === "size" ? ht(d => {
            const h = o ? n.measuredBox[d] : n.layoutBox[d]
              , y = ot(h);
            h.min = r[d].min,
            h.max = h.min + y
        }
        ) : pv(i, n.layoutBox, r) && ht(d => {
            const h = o ? n.measuredBox[d] : n.layoutBox[d]
              , y = ot(r[d]);
            h.max = h.min + y,
            e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0,
            e.relativeTarget[d].max = e.relativeTarget[d].min + y)
        }
        );
        const a = jr();
        _s(a, r, n.layoutBox);
        const l = jr();
        o ? _s(l, e.applyTransform(s, !0), n.measuredBox) : _s(l, r, n.layoutBox);
        const u = !cv(a);
        let f = !1;
        if (!e.resumeFrom) {
            const d = e.getClosestProjectingParent();
            if (d && !d.resumeFrom) {
                const {snapshot: h, layout: y} = d;
                if (h && y) {
                    const v = ye();
                    As(v, n.layoutBox, h.layoutBox);
                    const x = ye();
                    As(x, r, y.layoutBox),
                    dv(v, x) || (f = !0),
                    d.options.layoutRoot && (e.relativeTarget = x,
                    e.relativeTargetOrigin = v,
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
function OE(e) {
    xs && zn.totalNodes++,
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}
function ME(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}
function IE(e) {
    e.clearSnapshot()
}
function jp(e) {
    e.clearMeasurements()
}
function FE(e) {
    e.isLayoutDirty = !1
}
function VE(e) {
    const {visualElement: t} = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform()
}
function Cp(e) {
    e.finishAnimation(),
    e.targetDelta = e.relativeTarget = e.target = void 0,
    e.isProjectionDirty = !0
}
function BE(e) {
    e.resolveTargetDelta()
}
function zE(e) {
    e.calcProjection()
}
function UE(e) {
    e.resetSkewAndRotation()
}
function $E(e) {
    e.removeLeadSnapshot()
}
function Ep(e, t, n) {
    e.translate = ae(t.translate, 0, n),
    e.scale = ae(t.scale, 1, n),
    e.origin = t.origin,
    e.originPoint = t.originPoint
}
function Tp(e, t, n, r) {
    e.min = ae(t.min, n.min, r),
    e.max = ae(t.max, n.max, r)
}
function HE(e, t, n, r) {
    Tp(e.x, t.x, n.x, r),
    Tp(e.y, t.y, n.y, r)
}
function WE(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const KE = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , Pp = e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e)
  , Rp = Pp("applewebkit/") && !Pp("chrome/") ? Math.round : st;
function _p(e) {
    e.min = Rp(e.min),
    e.max = Rp(e.max)
}
function qE(e) {
    _p(e.x),
    _p(e.y)
}
function pv(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !XC(kp(t), kp(n), .2)
}
function GE(e) {
    var t;
    return e !== e.root && ((t = e.scroll) === null || t === void 0 ? void 0 : t.wasRoot)
}
const YE = hv({
    attachResizeListener: (e, t) => ni(e, "resize", t),
    measureScroll: () => ({
        x: document.documentElement.scrollLeft || document.body.scrollLeft,
        y: document.documentElement.scrollTop || document.body.scrollTop
    }),
    checkIsScrollRoot: () => !0
})
  , xl = {
    current: void 0
}
  , mv = hv({
    measureScroll: e => ({
        x: e.scrollLeft,
        y: e.scrollTop
    }),
    defaultParent: () => {
        if (!xl.current) {
            const e = new YE({});
            e.mount(window),
            e.setOptions({
                layoutScroll: !0
            }),
            xl.current = e
        }
        return xl.current
    }
    ,
    resetTransform: (e, t) => {
        e.style.transform = t !== void 0 ? t : "none"
    }
    ,
    checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
})
  , XE = {
    pan: {
        Feature: fE
    },
    drag: {
        Feature: dE,
        ProjectionNode: mv,
        MeasureLayout: av
    }
};
function Ap(e, t, n) {
    const {props: r} = e;
    e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
    const s = "onHover" + n
      , i = r[s];
    i && re.postRender( () => i(t, gi(t)))
}
class QE extends On {
    mount() {
        const {current: t} = this.node;
        t && (this.unmount = XN(t, n => (Ap(this.node, n, "Start"),
        r => Ap(this.node, r, "End"))))
    }
    unmount() {}
}
class JE extends On {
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
        this.unmount = mi(ni(this.node.current, "focus", () => this.onFocus()), ni(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
function Lp(e, t, n) {
    const {props: r} = e;
    e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
    const s = "onTap" + (n === "End" ? "" : n)
      , i = r[s];
    i && re.postRender( () => i(t, gi(t)))
}
class ZE extends On {
    mount() {
        const {current: t} = this.node;
        t && (this.unmount = ej(t, n => (Lp(this.node, n, "Start"),
        (r, {success: s}) => Lp(this.node, r, s ? "End" : "Cancel")), {
            useGlobalTarget: this.node.props.globalTapTarget
        }))
    }
    unmount() {}
}
const zu = new WeakMap
  , wl = new WeakMap
  , eT = e => {
    const t = zu.get(e.target);
    t && t(e)
}
  , tT = e => {
    e.forEach(eT)
}
;
function nT({root: e, ...t}) {
    const n = e || document;
    wl.has(n) || wl.set(n, {});
    const r = wl.get(n)
      , s = JSON.stringify(t);
    return r[s] || (r[s] = new IntersectionObserver(tT,{
        root: e,
        ...t
    })),
    r[s]
}
function rT(e, t, n) {
    const r = nT(t);
    return zu.set(e, n),
    r.observe(e),
    () => {
        zu.delete(e),
        r.unobserve(e)
    }
}
const sT = {
    some: 0,
    all: 1
};
class iT extends On {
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
            threshold: typeof s == "number" ? s : sT[s]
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
        return rT(this.node.current, o, a)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u")
            return;
        const {props: t, prevProps: n} = this.node;
        ["amount", "margin", "root"].some(oT(t, n)) && this.startObserver()
    }
    unmount() {}
}
function oT({viewport: e={}}, {viewport: t={}}={}) {
    return n => e[n] !== t[n]
}
const aT = {
    inView: {
        Feature: iT
    },
    tap: {
        Feature: ZE
    },
    focus: {
        Feature: JE
    },
    hover: {
        Feature: QE
    }
}
  , lT = {
    layout: {
        ProjectionNode: mv,
        MeasureLayout: av
    }
}
  , Uu = {
    current: null
}
  , gv = {
    current: !1
};
function uT() {
    if (gv.current = !0,
    !!Jc)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)")
              , t = () => Uu.current = e.matches;
            e.addListener(t),
            t()
        } else
            Uu.current = !1
}
const cT = [...zy, De, Rn]
  , dT = e => cT.find(By(e))
  , Dp = new WeakMap;
function fT(e, t, n) {
    for (const r in t) {
        const s = t[r]
          , i = n[r];
        if (Fe(s))
            e.addValue(r, s);
        else if (Fe(i))
            e.addValue(r, ei(s, {
                owner: e
            }));
        else if (i !== s)
            if (e.hasValue(r)) {
                const o = e.getValue(r);
                o.liveStyle === !0 ? o.jump(s) : o.hasAnimated || o.set(s)
            } else {
                const o = e.getStaticValue(r);
                e.addValue(r, ei(o !== void 0 ? o : s, {
                    owner: e
                }))
            }
    }
    for (const r in n)
        t[r] === void 0 && e.removeValue(r);
    return t
}
const Op = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
class hT {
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
        this.KeyframeResolver = jd,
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
            re.render(this.render, !1, !0))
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
        this.isControllingVariants = Na(n),
        this.isVariantNode = Yg(n),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(t && t.current);
        const {willChange: d, ...h} = this.scrapeMotionValuesFromProps(n, {}, this);
        for (const y in h) {
            const v = h[y];
            l[y] !== void 0 && Fe(v) && v.set(l[y], !1)
        }
    }
    mount(t) {
        this.current = t,
        Dp.set(t, this),
        this.projection && !this.projection.instance && this.projection.mount(t),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (n, r) => this.bindToMotionValue(r, n)),
        gv.current || uT(),
        this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : Uu.current,
        this.parent && this.parent.children.add(this),
        this.update(this.props, this.presenceContext)
    }
    unmount() {
        Dp.delete(this.current),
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
            this.props.onUpdate && re.preRender(this.notifyUpdate),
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
        for (t in Wr) {
            const n = Wr[t];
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
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : ye()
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
        for (let r = 0; r < Op.length; r++) {
            const s = Op[r];
            this.propEventSubscriptions[s] && (this.propEventSubscriptions[s](),
            delete this.propEventSubscriptions[s]);
            const i = "on" + s
              , o = t[i];
            o && (this.propEventSubscriptions[s] = this.on(s, o))
        }
        this.prevMotionValues = fT(this, this.scrapeMotionValuesFromProps(t, this.prevProps, this), this.prevMotionValues),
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
        return r === void 0 && n !== void 0 && (r = ei(n === null ? void 0 : n, {
            owner: this
        }),
        this.addValue(t, r)),
        r
    }
    readValue(t, n) {
        var r;
        let s = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : (r = this.getBaseTargetFromProps(this.props, t)) !== null && r !== void 0 ? r : this.readValueFromInstance(this.current, t, this.options);
        return s != null && (typeof s == "string" && (Fy(s) || Py(s)) ? s = parseFloat(s) : !dT(s) && Rn.test(n) && (s = Oy(t, n)),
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
            const o = id(this.props, r, (n = this.presenceContext) === null || n === void 0 ? void 0 : n.custom);
            o && (s = o[t])
        }
        if (r && s !== void 0)
            return s;
        const i = this.getBaseTargetFromProps(this.props, t);
        return i !== void 0 && !Fe(i) ? i : this.initialValues[t] !== void 0 && s === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new xd),
        this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
}
class yv extends hT {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = Uy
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
function pT(e) {
    return window.getComputedStyle(e)
}
class mT extends yv {
    constructor() {
        super(...arguments),
        this.type = "html",
        this.renderInstance = sy
    }
    readValueFromInstance(t, n) {
        if (ir.has(n)) {
            const r = Nd(n);
            return r && r.default || 0
        } else {
            const r = pT(t)
              , s = (ty(n) ? r.getPropertyValue(n) : r[n]) || 0;
            return typeof s == "string" ? s.trim() : s
        }
    }
    measureInstanceViewportBox(t, {transformPagePoint: n}) {
        return iv(t, n)
    }
    build(t, n, r) {
        ld(t, n, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return fd(t, n, r)
    }
}
class gT extends yv {
    constructor() {
        super(...arguments),
        this.type = "svg",
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = ye
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (ir.has(n)) {
            const r = Nd(n);
            return r && r.default || 0
        }
        return n = iy.has(n) ? n : nd(n),
        t.getAttribute(n)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return ly(t, n, r)
    }
    build(t, n, r) {
        ud(t, n, this.isSVGTag, r.transformTemplate)
    }
    renderInstance(t, n, r, s) {
        oy(t, n, r, s)
    }
    mount(t) {
        this.isSVGTag = dd(t.tagName),
        super.mount(t)
    }
}
const yT = (e, t) => sd(e) ? new gT(t) : new mT(t,{
    allowProjection: e !== b.Fragment
})
  , vT = $N({
    ...zC,
    ...aT,
    ...XE,
    ...lT
}, yT)
  , Q = sN(vT)
  , xT = () => {
    const {isDark: e, toggleTheme: t} = dg()
      , [n,r] = b.useState(!1)
      , [s,i] = b.useState(!1);
    b.useEffect( () => {
        const l = () => {
            r(window.scrollY > 20)
        }
        ;
        return window.addEventListener("scroll", l),
        () => window.removeEventListener("scroll", l)
    }
    , []);
    const o = [{
        name: "About",
        href: "#about"
    }, {
        name: "Skills",
        href: "#skills"
    }, {
        name: "Projects",
        href: "#projects"
    }, {
        name: "Contact",
        href: "#contact"
    }]
      , a = (l, u) => {
        l.preventDefault();
        const f = document.querySelector(u);
        if (f) {
            const h = document.body.getBoundingClientRect().top
              , x = f.getBoundingClientRect().top - h - 80;
            window.scrollTo({
                top: x,
                behavior: "smooth"
            })
        }
        i(!1)
    }
    ;
    return c.jsxs("nav", {
        className: `fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${n ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 py-3 shadow-sm" : "bg-transparent py-5"}`,
        children: [c.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: c.jsxs("div", {
                className: "flex items-center justify-between",
                children: [c.jsxs("a", {
                    href: "#",
                    onClick: l => a(l, "#home"),
                    className: "text-xl font-heading font-bold text-slate-900 dark:text-white tracking-tight",
                    children: ["Kamila", c.jsx("span", {
                        className: "text-primary",
                        children: " Fadaie"
                    })]
                }), c.jsxs("div", {
                    className: "hidden md:flex items-center space-x-8",
                    children: [o.map(l => c.jsx("a", {
                        href: l.href,
                        onClick: u => a(u, l.href),
                        className: "text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors",
                        children: l.name
                    }, l.name)), c.jsxs("div", {
                        className: "flex items-center space-x-4 border-l border-slate-200 dark:border-slate-700 pl-4",
                        children: [c.jsx("button", {
                            onClick: t,
                            className: "p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors",
                            "aria-label": "Toggle theme",
                            children: e ? c.jsx(Cu, {
                                className: "w-5 h-5"
                            }) : c.jsx(ju, {
                                className: "w-5 h-5"
                            })
                        }), c.jsx(Ur, {
                            to: "/admin/login",
                            className: "text-xs font-medium px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors",
                            children: "Login"
                        })]
                    })]
                }), c.jsxs("div", {
                    className: "md:hidden flex items-center space-x-4",
                    children: [c.jsx("button", {
                        onClick: t,
                        className: "p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors",
                        children: e ? c.jsx(Cu, {
                            className: "w-5 h-5"
                        }) : c.jsx(ju, {
                            className: "w-5 h-5"
                        })
                    }), c.jsx("button", {
                        onClick: () => i(!s),
                        className: "p-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors",
                        children: s ? c.jsx(xa, {
                            className: "w-6 h-6"
                        }) : c.jsx(Bg, {
                            className: "w-6 h-6"
                        })
                    })]
                })]
            })
        }), c.jsx(ba, {
            children: s && c.jsx(Q.div, {
                initial: {
                    opacity: 0,
                    height: 0
                },
                animate: {
                    opacity: 1,
                    height: "auto"
                },
                exit: {
                    opacity: 0,
                    height: 0
                },
                className: "md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 overflow-hidden",
                children: c.jsxs("div", {
                    className: "px-4 pt-2 pb-6 space-y-1",
                    children: [o.map(l => c.jsx("a", {
                        href: l.href,
                        onClick: u => a(u, l.href),
                        className: "block px-3 py-3 text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-md",
                        children: l.name
                    }, l.name)), c.jsx("div", {
                        className: "pt-4 mt-2 border-t border-slate-200 dark:border-slate-800",
                        children: c.jsx(Ur, {
                            to: "/admin/login",
                            className: "block px-3 py-3 text-base font-medium text-primary hover:bg-primary/5 rounded-md",
                            children: "Admin Login"
                        })
                    })]
                })
            })
        })]
    })
}
  , wT = () => {
    const {content: e} = bt();
    if (!e)
        return null;
    const t = n => {
        n.preventDefault();
        const r = document.querySelector("#projects");
        if (r) {
            const i = document.body.getBoundingClientRect().top
              , o = r.getBoundingClientRect().top;
            window.scrollTo({
                top: o - i - 80,
                behavior: "smooth"
            })
        }
    }
    ;
    return c.jsxs("section", {
        id: "home",
        className: "relative min-h-screen flex items-center justify-center pt-20 overflow-hidden",
        children: [c.jsx("div", {
            className: "absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob dark:bg-primary/10 dark:mix-blend-screen"
        }), c.jsx("div", {
            className: "absolute top-1/3 right-1/4 w-96 h-96 bg-purple-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000 dark:bg-purple-900/20 dark:mix-blend-screen"
        }), c.jsx("div", {
            className: "absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000 dark:bg-pink-900/20 dark:mix-blend-screen"
        }), c.jsxs("div", {
            className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
            children: [c.jsx(Q.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .5
                },
                children: c.jsx("span", {
                    className: "inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6",
                    children: "Available for new opportunities"
                })
            }), c.jsxs(Q.h1, {
                className: "text-5xl md:text-7xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-6",
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .5,
                    delay: .1
                },
                children: ["Hi, I'm", " ", c.jsx("span", {
                    className: "text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600",
                    children: e.heroName
                })]
            }), c.jsx(Q.h2, {
                className: "text-2xl md:text-3xl font-medium text-slate-600 dark:text-slate-300 mb-6",
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .5,
                    delay: .2
                },
                children: e.heroTitle
            }), c.jsx(Q.p, {
                className: "max-w-2xl mx-auto text-lg md:text-xl text-slate-500 dark:text-slate-400 mb-10",
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .5,
                    delay: .3
                },
                children: e.heroTagline
            }), c.jsxs(Q.div, {
                className: "flex flex-col sm:flex-row items-center justify-center gap-4",
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .5,
                    delay: .4
                },
                children: [c.jsxs("a", {
                    href: "#projects",
                    onClick: t,
                    className: "w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5",
                    children: ["View My Work", c.jsx(Mg, {
                        className: "w-4 h-4"
                    })]
                }), c.jsx("a", {
                    href: "#contact",
                    className: "w-full sm:w-auto px-8 py-3.5 rounded-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5",
                    children: "Contact Me"
                })]
            })]
        }), c.jsxs(Q.div, {
            className: "absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400",
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            transition: {
                delay: 1,
                duration: 1
            },
            children: [c.jsx("span", {
                className: "text-xs font-medium uppercase tracking-widest",
                children: "Scroll"
            }), c.jsx(Q.div, {
                className: "w-0.5 h-12 bg-gradient-to-b from-primary to-transparent",
                animate: {
                    scaleY: [0, 1, 0],
                    originY: [0, 0, 1]
                },
                transition: {
                    duration: 2,
                    repeat: 1 / 0,
                    ease: "easeInOut"
                }
            })]
        })]
    })
}
  , bT = () => {
    const {content: e} = bt();
    if (!e)
        return null;
    const t = [{
        icon: c.jsx(sS, {
            className: "w-6 h-6"
        }),
        title: "Community Support",
        description: "Experienced in supporting vulnerable children, families, and communities through educational and psychosocial programs."
    }, {
        icon: c.jsx(nS, {
            className: "w-6 h-6"
        }),
        title: "Teaching & Mentoring",
        description: "Passionate about teaching youth, preparing educational activities, and helping students grow with confidence."
    }, {
        icon: c.jsx(US, {
            className: "w-6 h-6"
        }),
        title: "Team Collaboration",
        description: "Skilled at working with NGOs, humanitarian organizations, and diverse teams to create positive community impact."
    }];
    return c.jsx("section", {
        id: "about",
        className: "py-24 bg-white dark:bg-slate-950 relative",
        children: c.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [c.jsxs(Q.div, {
                className: "text-center mb-16",
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0,
                    margin: "-100px"
                },
                transition: {
                    duration: .5
                },
                children: [c.jsx("h2", {
                    className: "text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4",
                    children: "About Me"
                }), c.jsx("div", {
                    className: "w-20 h-1.5 bg-primary mx-auto rounded-full"
                })]
            }), c.jsxs("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                children: [c.jsxs(Q.div, {
                    initial: {
                        opacity: 0,
                        x: -30
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0,
                        margin: "-100px"
                    },
                    transition: {
                        duration: .6
                    },
                    children: [c.jsx("h3", {
                        className: "text-2xl font-heading font-semibold text-slate-900 dark:text-white mb-6",
                        children: "Get to know me!"
                    }), c.jsx("div", {
                        className: "prose prose-lg dark:prose-invert text-slate-600 dark:text-slate-400",
                        children: (e.aboutText || "").split(`
`).map( (n, r) => c.jsx("p", {
                            className: "mb-4 leading-relaxed",
                            children: n
                        }, r))
                    })]
                }), c.jsx(Q.div, {
                    className: "grid grid-cols-1 sm:grid-cols-2 gap-6",
                    initial: {
                        opacity: 0,
                        x: 30
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0,
                        margin: "-100px"
                    },
                    transition: {
                        duration: .6,
                        delay: .2
                    },
                    children: t.map( (n, r) => c.jsxs("div", {
                        className: `p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 ${r === 2 ? "sm:col-span-2" : ""}`,
                        children: [c.jsx("div", {
                            className: "w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4",
                            children: n.icon
                        }), c.jsx("h4", {
                            className: "text-lg font-semibold text-slate-900 dark:text-white mb-2",
                            children: n.title
                        }), c.jsx("p", {
                            className: "text-slate-600 dark:text-slate-400 text-sm",
                            children: n.description
                        })]
                    }, r))
                })]
            })]
        })
    })
}
  , kT = () => {
    const {skills: e, categories: t} = bt();
    if (!e.length || !t.length)
        return null;
    const n = t.map(i => ({
        ...i,
        skills: e.filter(o => o.category === i.id)
    })).filter(i => i.skills.length > 0)
      , r = {
        hidden: {
            opacity: 0
        },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: .1
            }
        }
    }
      , s = {
        hidden: {
            opacity: 0,
            y: 20
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: .5
            }
        }
    };
    return c.jsx("section", {
        id: "skills",
        className: "py-24 bg-slate-50 dark:bg-slate-900 relative",
        children: c.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [c.jsxs(Q.div, {
                className: "text-center mb-16",
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0,
                    margin: "-100px"
                },
                transition: {
                    duration: .5
                },
                children: [c.jsx("h2", {
                    className: "text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4",
                    children: "My Skills"
                }), c.jsx("div", {
                    className: "w-20 h-1.5 bg-primary mx-auto rounded-full mb-6"
                }), c.jsx("p", {
                    className: "text-slate-600 dark:text-slate-400 max-w-2xl mx-auto",
                    children: "A comprehensive overview of my technical expertise and the tools I use to build robust applications."
                })]
            }), c.jsx(Q.div, {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
                variants: r,
                initial: "hidden",
                whileInView: "visible",
                viewport: {
                    once: !0,
                    margin: "-50px"
                },
                children: n.map(i => c.jsxs(Q.div, {
                    variants: s,
                    className: "bg-white dark:bg-slate-950 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-800",
                    children: [c.jsxs("h3", {
                        className: "text-xl font-heading font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-3",
                        children: [c.jsx("span", {
                            className: "w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm",
                            children: i.name.charAt(0)
                        }), i.name]
                    }), c.jsx("div", {
                        className: "space-y-5",
                        children: i.skills.map(o => c.jsxs("div", {
                            children: [c.jsxs("div", {
                                className: "flex justify-between items-center mb-2",
                                children: [c.jsx("span", {
                                    className: "text-sm font-medium text-slate-700 dark:text-slate-300",
                                    children: o.name
                                }), o.proficiency && c.jsxs("span", {
                                    className: "text-xs text-slate-500 dark:text-slate-500",
                                    children: [o.proficiency, "%"]
                                })]
                            }), o.proficiency && c.jsx("div", {
                                className: "w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden",
                                children: c.jsx(Q.div, {
                                    className: "h-full bg-gradient-to-r from-primary to-purple-500 rounded-full",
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
                                        delay: .2,
                                        ease: "easeOut"
                                    }
                                })
                            })]
                        }, o.id))
                    })]
                }, i.id))
            })]
        })
    })
}
  , vv = P.forwardRef( ({project: e, index: t}, n) => c.jsxs(Q.div, {
    ref: n,
    initial: {
        opacity: 0,
        y: 30
    },
    whileInView: {
        opacity: 1,
        y: 0
    },
    viewport: {
        once: !0,
        margin: "-50px"
    },
    transition: {
        duration: .5,
        delay: t * .1
    },
    className: "group flex flex-col bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300",
    children: [c.jsxs("div", {
        className: "relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800",
        children: [c.jsx("img", {
            src: e.image || `https://picsum.photos/seed/${e.id}/800/600`,
            alt: e.title,
            className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        }), c.jsxs("div", {
            className: "absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm",
            children: [e.github_link && c.jsx("a", {
                href: e.github_link,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors",
                title: "View Source",
                children: c.jsx(Mo, {
                    className: "w-5 h-5"
                })
            }), e.demo_link && c.jsx("a", {
                href: e.demo_link,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "p-3 bg-primary hover:bg-primary-hover text-white rounded-full transition-colors",
                title: "Live Demo",
                children: c.jsx(Nu, {
                    className: "w-5 h-5"
                })
            }), e.youtube_link && c.jsx("a", {
                href: e.youtube_link,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "p-3 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors",
                title: "Watch Video",
                children: c.jsx(Su, {
                    className: "w-5 h-5"
                })
            })]
        })]
    }), c.jsxs("div", {
        className: "p-6 flex flex-col flex-grow",
        children: [c.jsx("div", {
            className: "flex items-center justify-between mb-3",
            children: c.jsx("span", {
                className: "text-xs font-medium px-2.5 py-1 bg-primary/10 text-primary rounded-full",
                children: e.categoryName || "Project"
            })
        }), c.jsx("h3", {
            className: "text-xl font-heading font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors",
            children: e.title
        }), c.jsx("p", {
            className: "text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow line-clamp-3",
            children: e.description
        }), c.jsx("div", {
            className: "flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800",
            children: e.tech_stack.map( (r, s) => c.jsx("span", {
                className: "text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md",
                children: r
            }, s))
        })]
    })]
}));
vv.displayName = "ProjectCard";
const ST = () => {
    const {projects: e, categories: t} = bt()
      , [n,r] = b.useState("all")
      , s = b.useMemo( () => n === "all" ? e : e.filter(i => i.category === n), [e, n]);
    return e.length ? c.jsx("section", {
        id: "projects",
        className: "py-24 bg-white dark:bg-slate-950 relative",
        children: c.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [c.jsxs(Q.div, {
                className: "text-center mb-12",
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0,
                    margin: "-100px"
                },
                transition: {
                    duration: .5
                },
                children: [c.jsx("h2", {
                    className: "text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4",
                    children: "Featured Projects & Trainings"
                }), c.jsx("div", {
                    className: "w-20 h-1.5 bg-primary mx-auto rounded-full mb-6"
                }), c.jsx("p", {
                    className: "text-slate-600 dark:text-slate-400 max-w-2xl mx-auto",
                    children: "A selection of my recent work and trainings"
                })]
            }), c.jsxs(Q.div, {
                className: "flex flex-wrap justify-center gap-2 mb-12",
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
                    duration: .5,
                    delay: .2
                },
                children: [c.jsx("button", {
                    onClick: () => r("all"),
                    className: `px-5 py-2 rounded-full text-sm font-medium transition-all ${n === "all" ? "bg-primary text-white shadow-md shadow-primary/20" : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"}`,
                    children: "All Projects"
                }), t.map(i => c.jsx("button", {
                    onClick: () => r(i.id),
                    className: `px-5 py-2 rounded-full text-sm font-medium transition-all ${n === i.id ? "bg-primary text-white shadow-md shadow-primary/20" : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"}`,
                    children: i.name
                }, i.id))]
            }), c.jsx(Q.div, {
                layout: !0,
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
                children: c.jsx(ba, {
                    mode: "popLayout",
                    children: s.map( (i, o) => c.jsx(vv, {
                        project: i,
                        index: o
                    }, i.id))
                })
            }), s.length === 0 && c.jsx("div", {
                className: "text-center py-12",
                children: c.jsx("p", {
                    className: "text-slate-500 dark:text-slate-400",
                    children: "No projects found in this category."
                })
            })]
        })
    }) : null
}
;
var xv = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0
}
  , Mp = P.createContext && P.createContext(xv)
  , NT = ["attr", "size", "title"];
function jT(e, t) {
    if (e == null)
        return {};
    var n, r, s = CT(e, t);
    if (Object.getOwnPropertySymbols) {
        var i = Object.getOwnPropertySymbols(e);
        for (r = 0; r < i.length; r++)
            n = i[r],
            t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (s[n] = e[n])
    }
    return s
}
function CT(e, t) {
    if (e == null)
        return {};
    var n = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (t.indexOf(r) !== -1)
                continue;
            n[r] = e[r]
        }
    return n
}
function Ho() {
    return Ho = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                ({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Ho.apply(null, arguments)
}
function Ip(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        t && (r = r.filter(function(s) {
            return Object.getOwnPropertyDescriptor(e, s).enumerable
        })),
        n.push.apply(n, r)
    }
    return n
}
function Wo(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Ip(Object(n), !0).forEach(function(r) {
            ET(e, r, n[r])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ip(Object(n)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r))
        })
    }
    return e
}
function ET(e, t, n) {
    return (t = TT(t))in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n,
    e
}
function TT(e) {
    var t = PT(e, "string");
    return typeof t == "symbol" ? t : t + ""
}
function PT(e, t) {
    if (typeof e != "object" || !e)
        return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t);
        if (typeof r != "object")
            return r;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
function wv(e) {
    return e && e.map( (t, n) => P.createElement(t.tag, Wo({
        key: n
    }, t.attr), wv(t.child)))
}
function bv(e) {
    return t => P.createElement(RT, Ho({
        attr: Wo({}, e.attr)
    }, t), wv(e.child))
}
function RT(e) {
    var t = n => {
        var {attr: r, size: s, title: i} = e, o = jT(e, NT), a = s || n.size || "1em", l;
        return n.className && (l = n.className),
        e.className && (l = (l ? l + " " : "") + e.className),
        P.createElement("svg", Ho({
            stroke: "currentColor",
            fill: "currentColor",
            strokeWidth: "0"
        }, n.attr, r, o, {
            className: l,
            style: Wo(Wo({
                color: e.color || n.color
            }, n.style), e.style),
            height: a,
            width: a,
            xmlns: "http://www.w3.org/2000/svg"
        }), i && P.createElement("title", null, i), e.children)
    }
    ;
    return Mp !== void 0 ? P.createElement(Mp.Consumer, null, n => t(n)) : t(xv)
}
function _T(e) {
    return bv({
        attr: {
            viewBox: "0 0 496 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm121.8 169.9l-40.7 191.8c-3 13.6-11.1 16.9-22.4 10.5l-62-45.7-29.9 28.8c-3.3 3.3-6.1 6.1-12.5 6.1l4.4-63.1 114.9-103.8c5-4.4-1.1-6.9-7.7-2.5l-142 89.4-61.2-19.1c-13.3-4.2-13.6-13.3 2.8-19.7l239.1-92.2c11.1-4 20.8 2.7 17.2 19.5z"
            },
            child: []
        }]
    })(e)
}
function AT(e) {
    return bv({
        attr: {
            viewBox: "0 0 640 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M524.531,69.836a1.5,1.5,0,0,0-.764-.7A485.065,485.065,0,0,0,404.081,32.03a1.816,1.816,0,0,0-1.923.91,337.461,337.461,0,0,0-14.9,30.6,447.848,447.848,0,0,0-134.426,0,309.541,309.541,0,0,0-15.135-30.6,1.89,1.89,0,0,0-1.924-.91A483.689,483.689,0,0,0,116.085,69.137a1.712,1.712,0,0,0-.788.676C39.068,183.651,18.186,294.69,28.43,404.354a2.016,2.016,0,0,0,.765,1.375A487.666,487.666,0,0,0,176.02,479.918a1.9,1.9,0,0,0,2.063-.676A348.2,348.2,0,0,0,208.12,430.4a1.86,1.86,0,0,0-1.019-2.588,321.173,321.173,0,0,1-45.868-21.853,1.885,1.885,0,0,1-.185-3.126c3.082-2.309,6.166-4.711,9.109-7.137a1.819,1.819,0,0,1,1.9-.256c96.229,43.917,200.41,43.917,295.5,0a1.812,1.812,0,0,1,1.924.233c2.944,2.426,6.027,4.851,9.132,7.16a1.884,1.884,0,0,1-.162,3.126,301.407,301.407,0,0,1-45.89,21.83,1.875,1.875,0,0,0-1,2.611,391.055,391.055,0,0,0,30.014,48.815,1.864,1.864,0,0,0,2.063.7A486.048,486.048,0,0,0,610.7,405.729a1.882,1.882,0,0,0,.765-1.352C623.729,277.594,590.933,167.465,524.531,69.836ZM222.491,337.58c-28.972,0-52.844-26.587-52.844-59.239S193.056,219.1,222.491,219.1c29.665,0,53.306,26.82,52.843,59.239C275.334,310.993,251.924,337.58,222.491,337.58Zm195.38,0c-28.971,0-52.843-26.587-52.843-59.239S388.437,219.1,417.871,219.1c29.667,0,53.307,26.82,52.844,59.239C470.715,310.993,447.538,337.58,417.871,337.58Z"
            },
            child: []
        }]
    })(e)
}
const LT = () => {
    var i, o, a, l, u, f, d, h, y;
    const {content: e} = bt()
      , [t,n] = b.useState(!1);
    if (!e)
        return null;
    const r = v => {
        v.preventDefault(),
        n(!0),
        setTimeout( () => {
            n(!1),
            te.success("Message sent successfully! I will get back to you soon."),
            v.target.reset()
        }
        , 1500)
    }
      , s = [{
        icon: c.jsx(Mo, {
            className: "w-5 h-5"
        }),
        url: (i = e.socialLinks) == null ? void 0 : i.github,
        label: "GitHub"
    }, {
        icon: c.jsx(dS, {
            className: "w-5 h-5"
        }),
        url: (o = e.socialLinks) == null ? void 0 : o.linkedin,
        label: "LinkedIn"
    }, {
        icon: c.jsx(FS, {
            className: "w-5 h-5"
        }),
        url: (a = e.socialLinks) == null ? void 0 : a.twitter,
        label: "Twitter"
    }, {
        icon: c.jsx(KS, {
            className: "w-5 h-5"
        }),
        url: (l = e.socialLinks) == null ? void 0 : l.youtube,
        label: "YouTube"
    }, {
        icon: c.jsx(oS, {
            className: "w-5 h-5"
        }),
        url: (u = e.socialLinks) == null ? void 0 : u.instagram,
        label: "Instagram"
    }, {
        icon: c.jsx(q2, {
            className: "w-5 h-5"
        }),
        url: (f = e.socialLinks) == null ? void 0 : f.facebook,
        label: "Facebook"
    }, {
        icon: c.jsx(_T, {
            className: "w-5 h-5"
        }),
        url: (d = e.socialLinks) == null ? void 0 : d.telegram,
        label: "Telegram"
    }, {
        icon: c.jsx(AT, {
            className: "w-5 h-5"
        }),
        url: (h = e.socialLinks) == null ? void 0 : h.discord,
        label: "Discord"
    }, {
        icon: c.jsx(Fg, {
            className: "w-5 h-5"
        }),
        url: (y = e.socialLinks) == null ? void 0 : y.website,
        label: "Website"
    }].filter(v => v.url);
    return c.jsx("section", {
        id: "contact",
        className: "py-24 bg-slate-50 dark:bg-slate-900 relative",
        children: c.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [c.jsxs(Q.div, {
                className: "text-center mb-16",
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0,
                    margin: "-100px"
                },
                transition: {
                    duration: .5
                },
                children: [c.jsx("h2", {
                    className: "text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4",
                    children: "Get In Touch"
                }), c.jsx("div", {
                    className: "w-20 h-1.5 bg-primary mx-auto rounded-full mb-6"
                }), c.jsx("p", {
                    className: "text-slate-600 dark:text-slate-400 max-w-2xl mx-auto",
                    children: "Have a project in mind or want to discuss opportunities? I'd love to hear from you."
                })]
            }), c.jsxs("div", {
                className: "grid grid-cols-1 lg:grid-cols-5 gap-12",
                children: [c.jsx(Q.div, {
                    className: "lg:col-span-2 space-y-8",
                    initial: {
                        opacity: 0,
                        x: -30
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
                    children: c.jsxs("div", {
                        className: "bg-white dark:bg-slate-950 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm",
                        children: [c.jsx("h3", {
                            className: "text-2xl font-heading font-semibold text-slate-900 dark:text-white mb-6",
                            children: "Contact Information"
                        }), c.jsxs("div", {
                            className: "space-y-6",
                            children: [c.jsxs("div", {
                                className: "flex items-start gap-4",
                                children: [c.jsx("div", {
                                    className: "w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0",
                                    children: c.jsx(xS, {
                                        className: "w-5 h-5"
                                    })
                                }), c.jsxs("div", {
                                    children: [c.jsx("p", {
                                        className: "text-sm font-medium text-slate-500 dark:text-slate-400",
                                        children: "Email"
                                    }), c.jsx("a", {
                                        href: `mailto:${e.contactEmail}`,
                                        className: "text-slate-900 dark:text-white hover:text-primary transition-colors font-medium",
                                        children: e.contactEmail
                                    })]
                                })]
                            }), c.jsxs("div", {
                                className: "flex items-start gap-4",
                                children: [c.jsx("div", {
                                    className: "w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0",
                                    children: c.jsx(bS, {
                                        className: "w-5 h-5"
                                    })
                                }), c.jsxs("div", {
                                    children: [c.jsx("p", {
                                        className: "text-sm font-medium text-slate-500 dark:text-slate-400",
                                        children: "Location"
                                    }), c.jsx("p", {
                                        className: "text-slate-900 dark:text-white font-medium",
                                        children: e.location
                                    })]
                                })]
                            })]
                        }), c.jsxs("div", {
                            className: "mt-10 pt-8 border-t border-slate-100 dark:border-slate-800",
                            children: [c.jsx("p", {
                                className: "text-sm font-medium text-slate-500 dark:text-slate-400 mb-4",
                                children: "Connect with me"
                            }), c.jsx("div", {
                                className: "flex flex-wrap gap-4",
                                children: s.map( (v, x) => c.jsx("a", {
                                    href: v.url,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white flex items-center justify-center transition-all hover:-translate-y-1",
                                    "aria-label": v.label,
                                    children: v.icon
                                }, x))
                            })]
                        })]
                    })
                }), c.jsx(Q.div, {
                    className: "lg:col-span-3",
                    initial: {
                        opacity: 0,
                        x: 30
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .6,
                        delay: .2
                    },
                    children: c.jsxs("form", {
                        onSubmit: r,
                        className: "bg-white dark:bg-slate-950 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6",
                        children: [c.jsxs("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 gap-6",
                            children: [c.jsxs("div", {
                                children: [c.jsx("label", {
                                    htmlFor: "name",
                                    className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2",
                                    children: "Your Name"
                                }), c.jsx("input", {
                                    type: "text",
                                    id: "name",
                                    required: !0,
                                    className: "w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-slate-900 dark:text-white",
                                    placeholder: "John Doe"
                                })]
                            }), c.jsxs("div", {
                                children: [c.jsx("label", {
                                    htmlFor: "email",
                                    className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2",
                                    children: "Your Email"
                                }), c.jsx("input", {
                                    type: "email",
                                    id: "email",
                                    required: !0,
                                    className: "w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-slate-900 dark:text-white",
                                    placeholder: "john@example.com"
                                })]
                            })]
                        }), c.jsxs("div", {
                            children: [c.jsx("label", {
                                htmlFor: "subject",
                                className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2",
                                children: "Subject"
                            }), c.jsx("input", {
                                type: "text",
                                id: "subject",
                                required: !0,
                                className: "w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-slate-900 dark:text-white",
                                placeholder: "Project Inquiry"
                            })]
                        }), c.jsxs("div", {
                            children: [c.jsx("label", {
                                htmlFor: "message",
                                className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2",
                                children: "Message"
                            }), c.jsx("textarea", {
                                id: "message",
                                required: !0,
                                rows: 5,
                                className: "w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-slate-900 dark:text-white resize-none",
                                placeholder: "Tell me about your project..."
                            })]
                        }), c.jsx("button", {
                            type: "submit",
                            disabled: t,
                            className: "w-full sm:w-auto px-8 py-3.5 rounded-lg bg-primary hover:bg-primary-hover text-white font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed",
                            children: t ? c.jsx("div", {
                                className: "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                            }) : c.jsxs(c.Fragment, {
                                children: ["Send Message", c.jsx(_S, {
                                    className: "w-4 h-4"
                                })]
                            })
                        })]
                    })
                })]
            })]
        })
    })
}
  , DT = () => {
    const {content: e} = bt();
    return c.jsx("footer", {
        className: "bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-8",
        children: c.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4",
            children: [c.jsxs("p", {
                className: "text-slate-500 dark:text-slate-400 text-sm text-center md:text-left",
                children: ["© ", new Date().getFullYear(), " ", (e == null ? void 0 : e.heroName) || "Portfolio", ". All rights reserved."]
            }), c.jsxs("div", {
                className: "flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400",
                children: [c.jsx("a", {
                    href: "#home",
                    className: "hover:text-primary transition-colors",
                    children: "Home"
                }), c.jsx("a", {
                    href: "#about",
                    className: "hover:text-primary transition-colors",
                    children: "About"
                }), c.jsx("a", {
                    href: "#projects",
                    className: "hover:text-primary transition-colors",
                    children: "Projects"
                })]
            })]
        })
    })
}
  , OT = ({fullScreen: e=!1}) => {
    const t = c.jsxs("div", {
        className: "flex flex-col items-center justify-center space-y-4",
        children: [c.jsx(hS, {
            className: "w-10 h-10 text-primary animate-spin"
        }), c.jsx("p", {
            className: "text-slate-500 dark:text-slate-400 font-medium animate-pulse",
            children: "Loading..."
        })]
    });
    return e ? c.jsx("div", {
        className: "fixed inset-0 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center",
        children: t
    }) : c.jsx("div", {
        className: "w-full py-12 flex items-center justify-center",
        children: t
    })
}
  , MT = () => {
    const {isLoading: e, error: t} = bt();
    return e ? c.jsx(OT, {
        fullScreen: !0
    }) : t ? c.jsx("div", {
        className: "min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950",
        children: c.jsxs("div", {
            className: "text-center p-8 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-red-100 dark:border-red-900/30",
            children: [c.jsx("h2", {
                className: "text-2xl font-bold text-red-600 dark:text-red-400 mb-2",
                children: "Oops!"
            }), c.jsx("p", {
                className: "text-slate-600 dark:text-slate-400",
                children: t
            })]
        })
    }) : c.jsxs("div", {
        className: "min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-primary/20 selection:text-primary",
        children: [c.jsx(xT, {}), c.jsxs("main", {
            children: [c.jsx(wT, {}), c.jsx(bT, {}), c.jsx(kT, {}), c.jsx(ST, {}), c.jsx(LT, {})]
        }), c.jsx(DT, {})]
    })
}
  , IT = () => {
    const [e,t] = b.useState("admin")
      , [n,r] = b.useState("admin123")
      , [s,i] = b.useState(!1)
      , {login: o, isAuthenticated: a} = fa()
      , l = ca();
    if (a)
        return c.jsx(Bc, {
            to: "/admin",
            replace: !0
        });
    const u = async f => {
        var d, h;
        f.preventDefault(),
        i(!0);
        try {
            const y = await yt.auth.login({
                username: e,
                password: n
            })
              , {token: v, user: x} = y;
            o(v, x),
            te.success("Login successful"),
            l("/admin")
        } catch (y) {
            console.error(y),
            te.error(((h = (d = y == null ? void 0 : y.response) == null ? void 0 : d.data) == null ? void 0 : h.error) || "Invalid credentials")
        } finally {
            i(!1)
        }
    }
    ;
    return c.jsxs("div", {
        className: "min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 relative overflow-hidden",
        children: [c.jsx("div", {
            className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 dark:bg-primary/10"
        }), c.jsxs(Q.div, {
            initial: {
                opacity: 0,
                y: 20
            },
            animate: {
                opacity: 1,
                y: 0
            },
            className: "w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-8 relative z-10",
            children: [c.jsxs("div", {
                className: "text-center mb-8",
                children: [c.jsx("h1", {
                    className: "text-2xl font-heading font-bold text-slate-900 dark:text-white mb-2",
                    children: "Admin Dashboard"
                }), c.jsx("p", {
                    className: "text-slate-500 dark:text-slate-400 text-sm",
                    children: "Sign in to manage your portfolio content"
                })]
            }), c.jsxs("form", {
                onSubmit: u,
                className: "space-y-6",
                children: [c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2",
                        children: "Username"
                    }), c.jsxs("div", {
                        className: "relative",
                        children: [c.jsx("div", {
                            className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",
                            children: c.jsx(BS, {
                                className: "h-5 w-5 text-slate-400"
                            })
                        }), c.jsx("input", {
                            type: "text",
                            onChange: f => t(f.target.value),
                            required: !0,
                            className: "block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors",
                            placeholder: "admin"
                        })]
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2",
                        children: "Password"
                    }), c.jsxs("div", {
                        className: "relative",
                        children: [c.jsx("div", {
                            className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",
                            children: c.jsx(mS, {
                                className: "h-5 w-5 text-slate-400"
                            })
                        }), c.jsx("input", {
                            type: "password",
                            onChange: f => r(f.target.value),
                            required: !0,
                            className: "block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors",
                            placeholder: "••••••••"
                        })]
                    })]
                }), c.jsx("button", {
                    type: "submit",
                    disabled: s,
                    className: "w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all disabled:opacity-70",
                    children: s ? c.jsx("div", {
                        className: "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                    }) : c.jsxs(c.Fragment, {
                        children: ["Sign In", c.jsx(Mg, {
                            className: "w-4 h-4"
                        })]
                    })
                })]
            })]
        })]
    })
}
  , Fp = () => {
    const {logout: e} = fa()
      , t = [{
        name: "Dashboard",
        path: "/admin",
        icon: c.jsx(uS, {
            className: "w-5 h-5"
        }),
        exact: !0
    }, {
        name: "Projects",
        path: "/admin/projects",
        icon: c.jsx(Ig, {
            className: "w-5 h-5"
        })
    }, {
        name: "Categories",
        path: "/admin/categories",
        icon: c.jsx(zg, {
            className: "w-5 h-5"
        })
    }, {
        name: "Skills",
        path: "/admin/skills",
        icon: c.jsx(Ug, {
            className: "w-5 h-5"
        })
    }, {
        name: "Content",
        path: "/admin/content",
        icon: c.jsx(Y2, {
            className: "w-5 h-5"
        })
    }, {
        name: "Change Password",
        path: "/admin/change-password",
        icon: c.jsx(Vg, {
            className: "w-5 h-5"
        })
    }];
    return c.jsxs("aside", {
        className: "w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 h-screen sticky top-0 flex flex-col hidden md:flex",
        children: [c.jsx("div", {
            className: "p-6 border-b border-slate-200 dark:border-slate-800",
            children: c.jsxs("h2", {
                className: "text-xl font-heading font-bold text-slate-900 dark:text-white tracking-tight",
                children: ["Admin", c.jsx("span", {
                    className: "text-primary",
                    children: "Panel"
                })]
            })
        }), c.jsx("nav", {
            className: "flex-1 p-4 space-y-1 overflow-y-auto",
            children: t.map(n => c.jsxs(ob, {
                to: n.path,
                end: n.exact,
                className: ({isActive: r}) => `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${r ? "bg-primary/10 text-primary dark:bg-primary/20" : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"}`,
                children: [n.icon, n.name]
            }, n.name))
        }), c.jsxs("div", {
            className: "p-4 border-t border-slate-200 dark:border-slate-800 space-y-2",
            children: [c.jsxs("a", {
                href: "/",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors",
                children: [c.jsx(Fg, {
                    className: "w-5 h-5"
                }), "View Live Site"]
            }), c.jsxs("button", {
                onClick: e,
                className: "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors",
                children: [c.jsx(yS, {
                    className: "w-5 h-5"
                }), "Sign Out"]
            })]
        })]
    })
}
  , FT = ({children: e}) => {
    const [t,n] = b.useState(!1)
      , {isDark: r, toggleTheme: s} = dg();
    return c.jsxs("div", {
        className: "flex min-h-screen bg-slate-50 dark:bg-slate-950",
        children: [c.jsx(Fp, {}), c.jsx(ba, {
            children: t && c.jsxs(c.Fragment, {
                children: [c.jsx(Q.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    onClick: () => n(!1),
                    className: "fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
                }), c.jsx(Q.div, {
                    initial: {
                        x: "-100%"
                    },
                    animate: {
                        x: 0
                    },
                    exit: {
                        x: "-100%"
                    },
                    transition: {
                        type: "spring",
                        damping: 25,
                        stiffness: 200
                    },
                    className: "fixed inset-y-0 left-0 z-50 w-64 md:hidden",
                    children: c.jsx(Fp, {})
                })]
            })
        }), c.jsxs("div", {
            className: "flex-1 flex flex-col min-w-0",
            children: [c.jsxs("header", {
                className: "bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-30",
                children: [c.jsxs("div", {
                    className: "flex items-center gap-4",
                    children: [c.jsx("button", {
                        onClick: () => n(!0),
                        className: "md:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg",
                        children: c.jsx(Bg, {
                            className: "w-6 h-6"
                        })
                    }), c.jsx("h1", {
                        className: "text-lg font-semibold text-slate-900 dark:text-white md:hidden",
                        children: "Admin Panel"
                    })]
                }), c.jsxs("div", {
                    className: "flex items-center gap-4",
                    children: [c.jsx("button", {
                        onClick: s,
                        className: "p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 rounded-full transition-colors",
                        children: r ? c.jsx(Cu, {
                            className: "w-5 h-5"
                        }) : c.jsx(ju, {
                            className: "w-5 h-5"
                        })
                    }), c.jsx("div", {
                        className: "w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-medium text-sm",
                        children: "A"
                    })]
                })]
            }), c.jsx("main", {
                className: "flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden",
                children: e
            })]
        })]
    })
}
  , VT = () => {
    const {projects: e, categories: t, skills: n, content: r} = bt()
      , s = [{
        title: "Total Projects",
        value: e.length,
        icon: c.jsx(Ig, {
            className: "w-6 h-6"
        }),
        color: "bg-blue-500",
        link: "/admin/projects"
    }, {
        title: "Total Categories",
        value: t.length,
        icon: c.jsx(zg, {
            className: "w-6 h-6"
        }),
        color: "bg-purple-500",
        link: "/admin/categories"
    }, {
        title: "Total Skills",
        value: n.length,
        icon: c.jsx(Ug, {
            className: "w-6 h-6"
        }),
        color: "bg-emerald-500",
        link: "/admin/skills"
    }];
    return c.jsxs("div", {
        className: "max-w-6xl mx-auto",
        children: [c.jsxs("div", {
            className: "mb-8",
            children: [c.jsxs("h1", {
                className: "text-2xl font-heading font-bold text-slate-900 dark:text-white mb-2",
                children: ["Welcome back, ", (r == null ? void 0 : r.heroName) || "Admin", "! 👋"]
            }), c.jsx("p", {
                className: "text-slate-500 dark:text-slate-400",
                children: "Here's an overview of your portfolio content."
            })]
        }), c.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-8",
            children: s.map( (i, o) => c.jsxs(Q.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    delay: o * .1
                },
                className: "bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col",
                children: [c.jsxs("div", {
                    className: "flex items-center justify-between mb-4",
                    children: [c.jsx("div", {
                        className: `w-12 h-12 rounded-xl flex items-center justify-center text-white ${i.color}`,
                        children: i.icon
                    }), c.jsx(Ur, {
                        to: i.link,
                        className: "p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors",
                        children: c.jsx(z2, {
                            className: "w-5 h-5"
                        })
                    })]
                }), c.jsx("h3", {
                    className: "text-3xl font-bold text-slate-900 dark:text-white mb-1",
                    children: i.value
                }), c.jsx("p", {
                    className: "text-sm font-medium text-slate-500 dark:text-slate-400",
                    children: i.title
                })]
            }, i.title))
        }), c.jsxs("div", {
            className: "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden",
            children: [c.jsxs("div", {
                className: "p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center",
                children: [c.jsx("h2", {
                    className: "text-lg font-semibold text-slate-900 dark:text-white",
                    children: "Recent Projects"
                }), c.jsx(Ur, {
                    to: "/admin/projects",
                    className: "text-sm font-medium text-primary hover:text-primary-hover",
                    children: "View All"
                })]
            }), c.jsxs("div", {
                className: "divide-y divide-slate-200 dark:divide-slate-800",
                children: [e.slice(0, 5).map(i => c.jsxs("div", {
                    className: "p-4 sm:p-6 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors",
                    children: [c.jsx("div", {
                        className: "w-16 h-12 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0",
                        children: c.jsx("img", {
                            src: i.image || `https://picsum.photos/seed/${i.id}/100/100`,
                            alt: "",
                            className: "w-full h-full object-cover"
                        })
                    }), c.jsxs("div", {
                        className: "flex-1 min-w-0",
                        children: [c.jsx("h4", {
                            className: "text-sm font-medium text-slate-900 dark:text-white truncate",
                            children: i.title
                        }), c.jsx("p", {
                            className: "text-xs text-slate-500 dark:text-slate-400 truncate",
                            children: i.categoryName
                        })]
                    }), c.jsxs("div", {
                        className: "hidden sm:flex gap-2",
                        children: [(i.tech_stack || []).slice(0, 3).map( (o, a) => c.jsx("span", {
                            className: "px-2 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded",
                            children: o
                        }, a)), (i.tech_stack || []).length > 3 && c.jsxs("span", {
                            className: "px-2 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded",
                            children: ["+", (i.tech_stack || []).length - 3]
                        })]
                    })]
                }, i.id)), e.length === 0 && c.jsx("div", {
                    className: "p-8 text-center text-slate-500 dark:text-slate-400",
                    children: "No projects found."
                })]
            })]
        })]
    })
}
  , Ea = ({isOpen: e, onClose: t, title: n, children: r, maxWidth: s="max-w-2xl"}) => (b.useEffect( () => (e ? document.body.style.overflow = "hidden" : document.body.style.overflow = "unset",
() => {
    document.body.style.overflow = "unset"
}
), [e]),
b.useEffect( () => {
    const i = o => {
        o.key === "Escape" && t()
    }
    ;
    return window.addEventListener("keydown", i),
    () => window.removeEventListener("keydown", i)
}
, [t]),
c.jsx(ba, {
    children: e && c.jsxs(c.Fragment, {
        children: [c.jsx(Q.div, {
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
            className: "fixed inset-0 bg-slate-900/50 dark:bg-slate-950/80 backdrop-blur-sm z-50"
        }), c.jsx("div", {
            className: "fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none",
            children: c.jsxs(Q.div, {
                initial: {
                    opacity: 0,
                    scale: .95,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    scale: 1,
                    y: 0
                },
                exit: {
                    opacity: 0,
                    scale: .95,
                    y: 20
                },
                transition: {
                    type: "spring",
                    damping: 25,
                    stiffness: 300
                },
                className: `w-full ${s} bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 pointer-events-auto flex flex-col max-h-[90vh]`,
                children: [c.jsxs("div", {
                    className: "flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 shrink-0",
                    children: [c.jsx("h2", {
                        className: "text-xl font-heading font-semibold text-slate-900 dark:text-white",
                        children: n
                    }), c.jsx("button", {
                        onClick: t,
                        className: "p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors",
                        children: c.jsx(xa, {
                            className: "w-5 h-5"
                        })
                    })]
                }), c.jsx("div", {
                    className: "p-6 overflow-y-auto custom-scrollbar",
                    children: r
                })]
            })
        })]
    })
}))
  , Pd = ({isOpen: e, onClose: t, onConfirm: n, title: r, message: s, confirmText: i="Confirm", cancelText: o="Cancel", isDestructive: a=!0, isLoading: l=!1}) => c.jsxs(Ea, {
    isOpen: e,
    onClose: t,
    title: r,
    maxWidth: "max-w-md",
    children: [c.jsxs("div", {
        className: "flex flex-col items-center text-center mb-6",
        children: [c.jsx("div", {
            className: `w-12 h-12 rounded-full flex items-center justify-center mb-4 ${a ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" : "bg-primary/10 text-primary"}`,
            children: c.jsx(MS, {
                className: "w-6 h-6"
            })
        }), c.jsx("p", {
            className: "text-slate-600 dark:text-slate-300",
            children: s
        })]
    }), c.jsxs("div", {
        className: "flex justify-end gap-3",
        children: [c.jsx("button", {
            onClick: t,
            disabled: l,
            className: "px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50",
            children: o
        }), c.jsx("button", {
            onClick: n,
            disabled: l,
            className: `px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors flex items-center justify-center min-w-[100px] disabled:opacity-50 ${a ? "bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600" : "bg-primary hover:bg-primary-hover"}`,
            children: l ? c.jsx("div", {
                className: "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
            }) : i
        })]
    })]
})
  , BT = ({tags: e=[], onChange: t, placeholder: n="Type and press Enter...", label: r, error: s}) => {
    const [i,o] = b.useState("")
      , a = Array.isArray(e) ? e : []
      , l = f => {
        if (f.key === "Enter" || f.key === ",") {
            f.preventDefault();
            const d = i.trim();
            d && !a.includes(d) && t([...a, d]),
            o("")
        } else
            f.key === "Backspace" && !i && a.length > 0 && t(a.slice(0, -1))
    }
      , u = f => {
        t(a.filter( (d, h) => h !== f))
    }
    ;
    return c.jsxs("div", {
        className: "w-full",
        children: [r && c.jsx("label", {
            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
            children: r
        }), c.jsxs("div", {
            className: `flex flex-wrap gap-2 p-2 min-h-[42px] bg-white dark:bg-slate-900 border rounded-lg focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary transition-all ${s ? "border-red-500" : "border-slate-300 dark:border-slate-700"}`,
            children: [a.map( (f, d) => c.jsxs("span", {
                className: "flex items-center gap-1 px-2.5 py-1 text-sm bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-md",
                children: [f, c.jsx("button", {
                    type: "button",
                    onClick: () => u(d),
                    className: "text-slate-400 hover:text-red-500 focus:outline-none",
                    children: c.jsx(xa, {
                        className: "w-3 h-3"
                    })
                })]
            }, d)), c.jsx("input", {
                type: "text",
                value: i,
                onChange: f => o(f.target.value),
                onKeyDown: l,
                placeholder: a.length === 0 ? n : "",
                className: "flex-1 min-w-[120px] bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
            })]
        }), s && c.jsx("p", {
            className: "mt-1 text-sm text-red-500",
            children: s
        }), c.jsx("p", {
            className: "mt-1 text-xs text-slate-500 dark:text-slate-400",
            children: "Press Enter or comma to add a tag"
        })]
    })
}
  , zT = ({value: e, onChange: t, label: n, error: r}) => {
    const [s,i] = b.useState(!1)
      , [o,a] = b.useState(!1)
      , [l,u] = b.useState( () => e instanceof File ? URL.createObjectURL(e) : typeof e == "string" && e ? e : null)
      , f = b.useRef(null)
      , d = async p => {
        if (!p.type.startsWith("image/")) {
            alert("Please upload an image file");
            return
        }
        a(!0),
        await new Promise(g => setTimeout(g, 500));
        const m = URL.createObjectURL(p);
        u(m),
        t(p),
        a(!1)
    }
      , h = () => {
        l && l.startsWith("blob:") && URL.revokeObjectURL(l),
        u(null),
        t(null),
        f.current && (f.current.value = "")
    }
      , y = p => {
        p.preventDefault(),
        i(!0)
    }
      , v = p => {
        p.preventDefault(),
        i(!1)
    }
      , x = p => {
        p.preventDefault(),
        i(!1),
        p.dataTransfer.files && p.dataTransfer.files.length > 0 && d(p.dataTransfer.files[0])
    }
      , w = p => {
        p.target.files && p.target.files.length > 0 && d(p.target.files[0])
    }
    ;
    return P.useEffect( () => () => {
        l && l.startsWith("blob:") && URL.revokeObjectURL(l)
    }
    , [l]),
    c.jsxs("div", {
        className: "w-full",
        children: [n && c.jsx("label", {
            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
            children: n
        }), l ? c.jsxs("div", {
            className: "relative w-full h-48 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 group",
            children: [c.jsx("img", {
                src: l,
                alt: "Preview",
                className: "w-full h-full object-cover"
            }), c.jsx("div", {
                className: "absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center",
                children: c.jsx("button", {
                    type: "button",
                    onClick: h,
                    className: "p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors",
                    children: c.jsx(xa, {
                        className: "w-5 h-5"
                    })
                })
            })]
        }) : c.jsxs("div", {
            onDragOver: y,
            onDragLeave: v,
            onDrop: x,
            onClick: () => {
                var p;
                return (p = f.current) == null ? void 0 : p.click()
            }
            ,
            className: `w-full h-48 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition-colors ${s ? "border-primary bg-primary/5" : r ? "border-red-500 bg-red-50 dark:bg-red-900/10" : "border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50"}`,
            children: [o ? c.jsxs("div", {
                className: "flex flex-col items-center",
                children: [c.jsx("div", {
                    className: "w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-2"
                }), c.jsx("p", {
                    className: "text-sm text-slate-500 dark:text-slate-400",
                    children: "Uploading..."
                })]
            }) : c.jsxs(c.Fragment, {
                children: [c.jsx("div", {
                    className: "w-12 h-12 mb-3 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400",
                    children: c.jsx(H2, {
                        className: "w-6 h-6"
                    })
                }), c.jsx("p", {
                    className: "text-sm font-medium text-slate-700 dark:text-slate-300",
                    children: "Click or drag image to upload"
                }), c.jsx("p", {
                    className: "text-xs text-slate-500 dark:text-slate-400 mt-1",
                    children: "SVG, PNG, JPG or GIF (max. 5MB)"
                })]
            }), c.jsx("input", {
                type: "file",
                ref: f,
                onChange: w,
                accept: "image/*",
                className: "hidden"
            })]
        }), r && c.jsx("p", {
            className: "mt-1 text-sm text-red-500",
            children: r
        })]
    })
}
  , UT = () => {
    const {projects: e, categories: t, refreshData: n} = bt()
      , [r,s] = b.useState("")
      , [i,o] = b.useState("all")
      , [a,l] = b.useState(!1)
      , [u,f] = b.useState(!1)
      , [d,h] = b.useState(null)
      , [y,v] = b.useState(null)
      , [x,w] = b.useState(!1)
      , [p,m] = b.useState({
        title: "",
        description: "",
        tech_stack: [],
        category: t.length > 0 ? t[0].id : 0,
        image: null,
        github_link: "",
        demo_link: "",
        youtube_link: ""
    })
      , g = b.useMemo( () => e.filter(S => {
        const C = S.title.toLowerCase().includes(r.toLowerCase()) || S.description.toLowerCase().includes(r.toLowerCase())
          , D = i === "all" || S.category === i;
        return C && D
    }
    ), [e, r, i])
      , k = S => {
        var C;
        S ? (h(S),
        m({
            title: S.title,
            description: S.description,
            tech_stack: Array.isArray(S.tech_stack) ? S.tech_stack : ((C = S.tech_stack) == null ? void 0 : C.split(",")) || [],
            category: S.category,
            image: S.image,
            github_link: S.github_link,
            demo_link: S.demo_link,
            youtube_link: S.youtube_link
        })) : (h(null),
        m({
            title: "",
            description: "",
            tech_stack: [],
            category: t.length > 0 ? t[0].id : 0,
            image: null,
            github_link: "",
            demo_link: "",
            youtube_link: ""
        })),
        l(!0)
    }
      , j = async S => {
        var C;
        S.preventDefault(),
        w(!0);
        try {
            const D = new FormData;
            D.append("title", p.title),
            D.append("description", p.description),
            D.append("tech_stack", JSON.stringify(p.tech_stack)),
            D.append("category", String(p.category)),
            D.append("github_link", p.github_link),
            D.append("demo_link", p.demo_link),
            D.append("youtube_link", p.youtube_link),
            p.image instanceof File && D.append("image", p.image),
            d ? (await so.updateProject(d.id, D),
            te.success("Project updated successfully")) : (await so.createProject(D),
            te.success("Project created successfully")),
            await n(),
            l(!1)
        } catch (D) {
            console.error((C = D.response) == null ? void 0 : C.data),
            te.error("Failed to save project")
        } finally {
            w(!1)
        }
    }
    ;
    b.useEffect( () => {
        t.length > 0 && !t.some(S => S.id === p.category) && (m(S => ({
            ...S,
            category: t[0].id
        })),
        console.log(t))
    }
    , [t]);
    const E = async () => {
        if (y) {
            w(!0);
            try {
                await so.deleteProject(y),
                te.success("Project deleted successfully"),
                await n(),
                f(!1)
            } catch {
                te.error("Failed to delete project")
            } finally {
                w(!1),
                v(null)
            }
        }
    }
    ;
    return c.jsxs("div", {
        className: "max-w-6xl mx-auto space-y-6",
        children: [c.jsxs("div", {
            className: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",
            children: [c.jsxs("div", {
                children: [c.jsx("h1", {
                    className: "text-2xl font-heading font-bold text-slate-900 dark:text-white",
                    children: "Projects"
                }), c.jsx("p", {
                    className: "text-slate-500 dark:text-slate-400 text-sm",
                    children: "Manage your portfolio projects"
                })]
            }), c.jsxs("button", {
                onClick: () => k(),
                className: "px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm",
                children: [c.jsx(qc, {
                    className: "w-4 h-4"
                }), "Add Project"]
            })]
        }), c.jsxs("div", {
            className: "bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-4",
            children: [c.jsxs("div", {
                className: "relative flex-1",
                children: [c.jsx(PS, {
                    className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                }), c.jsx("input", {
                    type: "text",
                    placeholder: "Search projects...",
                    value: r,
                    onChange: S => s(S.target.value),
                    className: "w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                })]
            }), c.jsxs("div", {
                className: "relative min-w-[200px]",
                children: [c.jsx(J2, {
                    className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                }), c.jsxs("select", {
                    value: i,
                    onChange: S => o(S.target.value === "all" ? "all" : Number(S.target.value)),
                    className: "w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm appearance-none",
                    children: [c.jsx("option", {
                        value: "all",
                        children: "All Categories"
                    }), t.map(S => c.jsx("option", {
                        value: S.id,
                        children: S.name
                    }, S.id))]
                })]
            })]
        }), c.jsx("div", {
            className: "bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden",
            children: c.jsxs("div", {
                className: "overflow-x-auto",
                children: [c.jsxs("table", {
                    className: "w-full text-left border-collapse",
                    children: [c.jsx("thead", {
                        children: c.jsxs("tr", {
                            className: "bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold",
                            children: [c.jsx("th", {
                                className: "p-4",
                                children: "Project"
                            }), c.jsx("th", {
                                className: "p-4",
                                children: "Category"
                            }), c.jsx("th", {
                                className: "p-4 hidden md:table-cell",
                                children: "Tech Stack"
                            }), c.jsx("th", {
                                className: "p-4 hidden sm:table-cell",
                                children: "Links"
                            }), c.jsx("th", {
                                className: "p-4 text-right",
                                children: "Actions"
                            })]
                        })
                    }), c.jsx("tbody", {
                        className: "divide-y divide-slate-200 dark:divide-slate-800",
                        children: g.map(S => c.jsxs("tr", {
                            className: "hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group",
                            children: [c.jsx("td", {
                                className: "p-4",
                                children: c.jsxs("div", {
                                    className: "flex items-center gap-4",
                                    children: [c.jsx("div", {
                                        className: "w-12 h-12 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 border border-slate-200 dark:border-slate-700",
                                        children: c.jsx("img", {
                                            src: S.image,
                                            alt: "",
                                            className: "w-full h-full object-cover"
                                        })
                                    }), c.jsxs("div", {
                                        children: [c.jsx("h4", {
                                            className: "text-sm font-semibold text-slate-900 dark:text-white",
                                            children: S.title
                                        }), c.jsx("p", {
                                            className: "text-xs text-slate-500 dark:text-slate-400 line-clamp-1 max-w-[200px]",
                                            children: S.description
                                        })]
                                    })]
                                })
                            }), c.jsx("td", {
                                className: "p-4",
                                children: c.jsx("span", {
                                    className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary",
                                    children: S.categoryName
                                })
                            }), c.jsx("td", {
                                className: "p-4 hidden md:table-cell",
                                children: c.jsxs("div", {
                                    className: "flex flex-wrap gap-1 max-w-[200px]",
                                    children: [S.tech_stack.slice(0, 3).map( (C, D) => c.jsx("span", {
                                        className: "px-2 py-1 text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-700",
                                        children: C
                                    }, D)), S.tech_stack.length > 3 && c.jsxs("span", {
                                        className: "px-2 py-1 text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded border border-slate-200 dark:border-slate-700",
                                        children: ["+", S.tech_stack.length - 3]
                                    })]
                                })
                            }), c.jsx("td", {
                                className: "p-4 hidden sm:table-cell",
                                children: c.jsxs("div", {
                                    className: "flex gap-2",
                                    children: [S.github_link && c.jsx("a", {
                                        href: S.github_link,
                                        target: "_blank",
                                        rel: "noreferrer",
                                        className: "text-slate-400 hover:text-slate-900 dark:hover:text-white",
                                        children: c.jsx(Mo, {
                                            className: "w-4 h-4"
                                        })
                                    }), S.demo_link && c.jsx("a", {
                                        href: S.demo_link,
                                        target: "_blank",
                                        rel: "noreferrer",
                                        className: "text-slate-400 hover:text-primary",
                                        children: c.jsx(Nu, {
                                            className: "w-4 h-4"
                                        })
                                    }), S.youtube_link && c.jsx("a", {
                                        href: S.youtube_link,
                                        target: "_blank",
                                        rel: "noreferrer",
                                        className: "text-slate-400 hover:text-red-500",
                                        children: c.jsx(Su, {
                                            className: "w-4 h-4"
                                        })
                                    })]
                                })
                            }), c.jsx("td", {
                                className: "p-4 text-right",
                                children: c.jsxs("div", {
                                    className: "flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity",
                                    children: [c.jsx("button", {
                                        onClick: () => k(S),
                                        className: "p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors",
                                        title: "Edit",
                                        children: c.jsx(Kc, {
                                            className: "w-4 h-4"
                                        })
                                    }), c.jsx("button", {
                                        onClick: () => {
                                            v(S.id),
                                            f(!0)
                                        }
                                        ,
                                        className: "p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors",
                                        title: "Delete",
                                        children: c.jsx(Gc, {
                                            className: "w-4 h-4"
                                        })
                                    })]
                                })
                            })]
                        }, S.id))
                    })]
                }), g.length === 0 && c.jsx("div", {
                    className: "p-12 text-center",
                    children: c.jsx("p", {
                        className: "text-slate-500 dark:text-slate-400",
                        children: "No projects found matching your criteria."
                    })
                })]
            })
        }), c.jsx(Ea, {
            isOpen: a,
            onClose: () => !x && l(!1),
            title: d ? "Edit Project" : "Add New Project",
            maxWidth: "max-w-3xl",
            children: c.jsxs("form", {
                onSubmit: j,
                className: "space-y-6",
                children: [c.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                    children: [c.jsxs("div", {
                        className: "space-y-6",
                        children: [c.jsxs("div", {
                            children: [c.jsx("label", {
                                className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                                children: "Project Title *"
                            }), c.jsx("input", {
                                type: "text",
                                required: !0,
                                value: p.title,
                                onChange: S => m({
                                    ...p,
                                    title: S.target.value
                                }),
                                className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm",
                                placeholder: "e.g. E-Commerce Platform"
                            })]
                        }), c.jsxs("div", {
                            children: [c.jsx("label", {
                                className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                                children: "Category *"
                            }), c.jsx("select", {
                                required: !0,
                                value: p.category,
                                onChange: S => m({
                                    ...p,
                                    category: Number(S.target.value)
                                }),
                                className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm",
                                children: t.map(S => c.jsx("option", {
                                    value: S.id,
                                    children: S.name
                                }, S.id))
                            })]
                        }), c.jsxs("div", {
                            children: [c.jsx("label", {
                                className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                                children: "Description *"
                            }), c.jsx("textarea", {
                                required: !0,
                                rows: 4,
                                value: p.description,
                                onChange: S => m({
                                    ...p,
                                    description: S.target.value
                                }),
                                className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm resize-none",
                                placeholder: "Describe the project..."
                            })]
                        }), c.jsx(BT, {
                            label: "Tech Stack *",
                            tags: p.tech_stack ?? [],
                            onChange: S => m({
                                ...p,
                                tech_stack: S
                            }),
                            placeholder: "e.g. React, Node.js (Press Enter)"
                        })]
                    }), c.jsxs("div", {
                        className: "space-y-6",
                        children: [c.jsx(zT, {
                            label: "Project Image",
                            value: p.image,
                            onChange: S => m({
                                ...p,
                                image: S
                            })
                        }), c.jsxs("div", {
                            className: "space-y-4",
                            children: [c.jsx("h4", {
                                className: "text-sm font-medium text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2",
                                children: "Links (Optional)"
                            }), c.jsxs("div", {
                                className: "relative",
                                children: [c.jsx(Mo, {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                                }), c.jsx("input", {
                                    type: "url",
                                    value: p.github_link,
                                    onChange: S => m({
                                        ...p,
                                        github_link: S.target.value
                                    }),
                                    className: "w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm",
                                    placeholder: "GitHub Repository URL"
                                })]
                            }), c.jsxs("div", {
                                className: "relative",
                                children: [c.jsx(Nu, {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                                }), c.jsx("input", {
                                    type: "url",
                                    value: p.demo_link,
                                    onChange: S => m({
                                        ...p,
                                        demo_link: S.target.value
                                    }),
                                    className: "w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm",
                                    placeholder: "Live Demo URL"
                                })]
                            }), c.jsxs("div", {
                                className: "relative",
                                children: [c.jsx(Su, {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
                                }), c.jsx("input", {
                                    type: "url",
                                    value: p.youtube_link,
                                    onChange: S => m({
                                        ...p,
                                        youtube_link: S.target.value
                                    }),
                                    className: "w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm",
                                    placeholder: "YouTube Video URL"
                                })]
                            })]
                        })]
                    })]
                }), c.jsxs("div", {
                    className: "flex justify-end gap-3 pt-6 border-t border-slate-200 dark:border-slate-800",
                    children: [c.jsx("button", {
                        type: "button",
                        onClick: () => l(!1),
                        disabled: x,
                        className: "px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50",
                        children: "Cancel"
                    }), c.jsx("button", {
                        type: "submit",
                        disabled: x,
                        className: "px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-lg transition-colors flex items-center justify-center min-w-[100px] disabled:opacity-70",
                        children: x ? c.jsx("div", {
                            className: "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                        }) : "Save Project"
                    })]
                })]
            })
        }), c.jsx(Pd, {
            isOpen: u,
            onClose: () => !x && f(!1),
            onConfirm: E,
            title: "Delete Project",
            message: "Are you sure you want to delete this project? This action cannot be undone.",
            confirmText: "Delete",
            isLoading: x
        })]
    })
}
  , $T = () => {
    const {categories: e, refreshData: t} = bt()
      , [n,r] = b.useState(!1)
      , [s,i] = b.useState(!1)
      , [o,a] = b.useState(null)
      , [l,u] = b.useState(null)
      , [f,d] = b.useState(!1)
      , [h,y] = b.useState({
        name: "",
        slug: ""
    })
      , v = g => g.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")
      , x = g => {
        const k = g.target.value;
        y({
            name: k,
            slug: v(k)
        })
    }
      , w = g => {
        g ? (a(g),
        y({
            name: g.name,
            slug: g.slug
        })) : (a(null),
        y({
            name: "",
            slug: ""
        })),
        r(!0)
    }
      , p = async g => {
        g.preventDefault(),
        console.log("FORM SUBMIT"),
        console.log(h),
        d(!0);
        try {
            const k = await yt.categories.createCategory(h);
            console.log("API RESULT:", k),
            te.success("Category created successfully"),
            await t(),
            r(!1)
        } catch (k) {
            console.error("API ERROR:", k),
            te.error("Failed to save category")
        } finally {
            d(!1)
        }
    }
      , m = async () => {
        if (l) {
            d(!0);
            try {
                await yt.categories.deleteCategory(l),
                te.success("Category deleted successfully"),
                await t(),
                i(!1)
            } catch {
                te.error("Failed to delete category")
            } finally {
                d(!1),
                u(null)
            }
        }
    }
    ;
    return c.jsxs("div", {
        className: "max-w-4xl mx-auto space-y-6",
        children: [c.jsxs("div", {
            className: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",
            children: [c.jsxs("div", {
                children: [c.jsx("h1", {
                    className: "text-2xl font-heading font-bold text-slate-900 dark:text-white",
                    children: "Categories"
                }), c.jsx("p", {
                    className: "text-slate-500 dark:text-slate-400 text-sm",
                    children: "Manage project and skill categories"
                })]
            }), c.jsxs("button", {
                onClick: () => w(),
                className: "px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm",
                children: [c.jsx(qc, {
                    className: "w-4 h-4"
                }), "Add Category"]
            })]
        }), c.jsx("div", {
            className: "bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden",
            children: c.jsxs("div", {
                className: "overflow-x-auto",
                children: [c.jsxs("table", {
                    className: "w-full text-left border-collapse",
                    children: [c.jsx("thead", {
                        children: c.jsxs("tr", {
                            className: "bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold",
                            children: [c.jsx("th", {
                                className: "p-4",
                                children: "Name"
                            }), c.jsx("th", {
                                className: "p-4",
                                children: "Slug"
                            }), c.jsx("th", {
                                className: "p-4 text-right",
                                children: "Actions"
                            })]
                        })
                    }), c.jsx("tbody", {
                        className: "divide-y divide-slate-200 dark:divide-slate-800",
                        children: e.map(g => c.jsxs("tr", {
                            className: "hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group",
                            children: [c.jsx("td", {
                                className: "p-4",
                                children: c.jsx("span", {
                                    className: "font-medium text-slate-900 dark:text-white",
                                    children: g.name
                                })
                            }), c.jsx("td", {
                                className: "p-4",
                                children: c.jsx("span", {
                                    className: "font-mono text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded",
                                    children: g.slug
                                })
                            }), c.jsx("td", {
                                className: "p-4 text-right",
                                children: c.jsxs("div", {
                                    className: "flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity",
                                    children: [c.jsx("button", {
                                        onClick: () => w(g),
                                        className: "p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors",
                                        title: "Edit",
                                        children: c.jsx(Kc, {
                                            className: "w-4 h-4"
                                        })
                                    }), c.jsx("button", {
                                        onClick: () => {
                                            u(g.id),
                                            i(!0)
                                        }
                                        ,
                                        className: "p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors",
                                        title: "Delete",
                                        children: c.jsx(Gc, {
                                            className: "w-4 h-4"
                                        })
                                    })]
                                })
                            })]
                        }, g.id))
                    })]
                }), e.length === 0 && c.jsx("div", {
                    className: "p-12 text-center",
                    children: c.jsx("p", {
                        className: "text-slate-500 dark:text-slate-400",
                        children: "No categories found."
                    })
                })]
            })
        }), c.jsx(Ea, {
            isOpen: n,
            onClose: () => !f && r(!1),
            title: o ? "Edit Category" : "Add New Category",
            maxWidth: "max-w-md",
            children: c.jsxs("form", {
                onSubmit: p,
                className: "space-y-4",
                children: [c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                        children: "Category Name *"
                    }), c.jsx("input", {
                        type: "text",
                        required: !0,
                        value: h.name,
                        onChange: x,
                        className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm",
                        placeholder: "e.g. Frontend"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                        children: "Slug *"
                    }), c.jsx("input", {
                        type: "text",
                        required: !0,
                        value: h.slug,
                        onChange: g => y({
                            ...h,
                            slug: g.target.value
                        }),
                        className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm font-mono"
                    }), c.jsx("p", {
                        className: "mt-1 text-xs text-slate-500",
                        children: "Used for URLs and filtering. Auto-generated from name."
                    })]
                }), c.jsxs("div", {
                    className: "flex justify-end gap-3 pt-6 mt-6 border-t border-slate-200 dark:border-slate-800",
                    children: [c.jsx("button", {
                        type: "button",
                        onClick: () => r(!1),
                        disabled: f,
                        className: "px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50",
                        children: "Cancel"
                    }), c.jsx("button", {
                        type: "submit",
                        disabled: f,
                        className: "px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-lg transition-colors flex items-center justify-center min-w-[100px] disabled:opacity-70",
                        children: f ? c.jsx("div", {
                            className: "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                        }) : "Save"
                    })]
                })]
            })
        }), c.jsx(Pd, {
            isOpen: s,
            onClose: () => !f && i(!1),
            onConfirm: m,
            title: "Delete Category",
            message: "Are you sure you want to delete this category? Projects and skills associated with it might be affected.",
            confirmText: "Delete",
            isLoading: f
        })]
    })
}
  , HT = () => {
    const {skills: e, categories: t, refreshData: n} = bt()
      , [r,s] = b.useState(!1)
      , [i,o] = b.useState(!1)
      , [a,l] = b.useState(null)
      , [u,f] = b.useState(null)
      , [d,h] = b.useState(!1)
      , [y,v] = b.useState({
        name: "",
        category: t.length > 0 ? t[0].id : 0,
        proficiency: 80
    })
      , x = m => {
        m ? (l(m),
        v({
            name: m.name,
            category: m.category,
            proficiency: m.proficiency || 80
        })) : (l(null),
        v({
            name: "",
            category: t.length > 0 ? t[0].id : 0,
            proficiency: 80
        })),
        s(!0)
    }
      , w = async m => {
        if (m.preventDefault(),
        !y.name) {
            te.error("Please enter a skill name");
            return
        }
        h(!0);
        try {
            a ? (await yt.skills.updateSkill(a.id, y),
            te.success("Skill updated successfully")) : (await yt.skills.createSkill(y),
            te.success("Skill created successfully")),
            await n(),
            s(!1)
        } catch {
            te.error("Failed to save skill")
        } finally {
            h(!1)
        }
    }
      , p = async () => {
        if (u) {
            h(!0);
            try {
                await yt.skills.deleteSkill(u),
                te.success("Skill deleted successfully"),
                await n(),
                o(!1)
            } catch {
                te.error("Failed to delete skill")
            } finally {
                h(!1),
                f(null)
            }
        }
    }
    ;
    return c.jsxs("div", {
        className: "max-w-5xl mx-auto space-y-6",
        children: [c.jsxs("div", {
            className: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",
            children: [c.jsxs("div", {
                children: [c.jsx("h1", {
                    className: "text-2xl font-heading font-bold text-slate-900 dark:text-white",
                    children: "Skills"
                }), c.jsx("p", {
                    className: "text-slate-500 dark:text-slate-400 text-sm",
                    children: "Manage your technical skills and proficiencies"
                })]
            }), c.jsxs("button", {
                onClick: () => x(),
                className: "px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm",
                children: [c.jsx(qc, {
                    className: "w-4 h-4"
                }), "Add Skill"]
            })]
        }), c.jsx("div", {
            className: "bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden",
            children: c.jsxs("div", {
                className: "overflow-x-auto",
                children: [c.jsxs("table", {
                    className: "w-full text-left border-collapse",
                    children: [c.jsx("thead", {
                        children: c.jsxs("tr", {
                            className: "bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold",
                            children: [c.jsx("th", {
                                className: "p-4",
                                children: "Skill Name"
                            }), c.jsx("th", {
                                className: "p-4",
                                children: "Category"
                            }), c.jsx("th", {
                                className: "p-4 w-1/3",
                                children: "Proficiency"
                            }), c.jsx("th", {
                                className: "p-4 text-right",
                                children: "Actions"
                            })]
                        })
                    }), c.jsx("tbody", {
                        className: "divide-y divide-slate-200 dark:divide-slate-800",
                        children: e.map(m => c.jsxs("tr", {
                            className: "hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group",
                            children: [c.jsx("td", {
                                className: "p-4",
                                children: c.jsx("span", {
                                    className: "font-medium text-slate-900 dark:text-white",
                                    children: m.name
                                })
                            }), c.jsx("td", {
                                className: "p-4",
                                children: c.jsx("span", {
                                    className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
                                    children: m.categoryName
                                })
                            }), c.jsx("td", {
                                className: "p-4",
                                children: c.jsxs("div", {
                                    className: "flex items-center gap-3",
                                    children: [c.jsx("div", {
                                        className: "flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden",
                                        children: c.jsx("div", {
                                            className: "h-full bg-primary rounded-full",
                                            style: {
                                                width: `${m.proficiency || 0}%`
                                            }
                                        })
                                    }), c.jsxs("span", {
                                        className: "text-xs font-medium text-slate-500 dark:text-slate-400 w-8",
                                        children: [m.proficiency, "%"]
                                    })]
                                })
                            }), c.jsx("td", {
                                className: "p-4 text-right",
                                children: c.jsxs("div", {
                                    className: "flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity",
                                    children: [c.jsx("button", {
                                        onClick: () => x(m),
                                        className: "p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors",
                                        title: "Edit",
                                        children: c.jsx(Kc, {
                                            className: "w-4 h-4"
                                        })
                                    }), c.jsx("button", {
                                        onClick: () => {
                                            f(m.id),
                                            o(!0)
                                        }
                                        ,
                                        className: "p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors",
                                        title: "Delete",
                                        children: c.jsx(Gc, {
                                            className: "w-4 h-4"
                                        })
                                    })]
                                })
                            })]
                        }, m.id))
                    })]
                }), e.length === 0 && c.jsx("div", {
                    className: "p-12 text-center",
                    children: c.jsx("p", {
                        className: "text-slate-500 dark:text-slate-400",
                        children: "No skills found."
                    })
                })]
            })
        }), c.jsx(Ea, {
            isOpen: r,
            onClose: () => !d && s(!1),
            title: a ? "Edit Skill" : "Add New Skill",
            maxWidth: "max-w-md",
            children: c.jsxs("form", {
                onSubmit: w,
                className: "space-y-4",
                children: [c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                        children: "Skill Name *"
                    }), c.jsx("input", {
                        type: "text",
                        required: !0,
                        value: y.name,
                        onChange: m => v({
                            ...y,
                            name: m.target.value
                        }),
                        className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm",
                        placeholder: "e.g. React"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                        children: "Category *"
                    }), c.jsx("select", {
                        required: !0,
                        value: y.category,
                        onChange: m => v({
                            ...y,
                            category: Number(m.target.value)
                        }),
                        className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm",
                        children: t.map(m => c.jsx("option", {
                            value: m.id,
                            children: m.name
                        }, m.id))
                    })]
                }), c.jsxs("div", {
                    children: [c.jsxs("label", {
                        className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 flex justify-between",
                        children: [c.jsx("span", {
                            children: "Proficiency"
                        }), c.jsxs("span", {
                            className: "text-primary",
                            children: [y.proficiency, "%"]
                        })]
                    }), c.jsx("input", {
                        type: "range",
                        min: "0",
                        max: "100",
                        step: "5",
                        value: y.proficiency,
                        onChange: m => v({
                            ...y,
                            proficiency: Number(m.target.value)
                        }),
                        className: "w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                    })]
                }), c.jsxs("div", {
                    className: "flex justify-end gap-3 pt-6 mt-6 border-t border-slate-200 dark:border-slate-800",
                    children: [c.jsx("button", {
                        type: "button",
                        onClick: () => s(!1),
                        disabled: d,
                        className: "px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50",
                        children: "Cancel"
                    }), c.jsx("button", {
                        type: "submit",
                        disabled: d,
                        className: "px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-lg transition-colors flex items-center justify-center min-w-[100px] disabled:opacity-70",
                        children: d ? c.jsx("div", {
                            className: "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                        }) : "Save"
                    })]
                })]
            })
        }), c.jsx(Pd, {
            isOpen: i,
            onClose: () => !d && o(!1),
            onConfirm: p,
            title: "Delete Skill",
            message: "Are you sure you want to delete this skill?",
            confirmText: "Delete",
            isLoading: d
        })]
    })
}
  , WT = () => {
    const {content: e, refreshData: t} = bt()
      , [n,r] = b.useState(!1)
      , [s,i] = b.useState({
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
        var l, u, f, d, h, y, v, x, w;
        e && i({
            heroName: e.heroName || "",
            heroTitle: e.heroTitle || "",
            heroTagline: e.heroTagline || "",
            aboutText: e.aboutText || "",
            contactEmail: e.contactEmail || "",
            location: e.location || "",
            socialLinks: {
                github: ((l = e.socialLinks) == null ? void 0 : l.github) || "",
                linkedin: ((u = e.socialLinks) == null ? void 0 : u.linkedin) || "",
                twitter: ((f = e.socialLinks) == null ? void 0 : f.twitter) || "",
                youtube: ((d = e.socialLinks) == null ? void 0 : d.youtube) || "",
                instagram: ((h = e.socialLinks) == null ? void 0 : h.instagram) || "",
                facebook: ((y = e.socialLinks) == null ? void 0 : y.facebook) || "",
                telegram: ((v = e.socialLinks) == null ? void 0 : v.telegram) || "",
                discord: ((x = e.socialLinks) == null ? void 0 : x.discord) || "",
                website: ((w = e.socialLinks) == null ? void 0 : w.website) || ""
            }
        })
    }
    , [e]);
    const o = async l => {
        l.preventDefault(),
        r(!0);
        try {
            await yt.content.updateContent(s),
            te.success("Site content updated successfully"),
            await t()
        } catch {
            te.error("Failed to update content")
        } finally {
            r(!1)
        }
    }
      , a = (l, u) => {
        i(f => ({
            ...f,
            socialLinks: {
                ...f.socialLinks,
                [l]: u
            }
        }))
    }
    ;
    return c.jsxs("div", {
        className: "max-w-4xl mx-auto space-y-6 pb-12",
        children: [c.jsxs("div", {
            children: [c.jsx("h1", {
                className: "text-2xl font-heading font-bold text-slate-900 dark:text-white",
                children: "Site Content"
            }), c.jsx("p", {
                className: "text-slate-500 dark:text-slate-400 text-sm",
                children: "Manage the text and links displayed on your public portfolio"
            })]
        }), c.jsxs("form", {
            onSubmit: o,
            className: "space-y-8",
            children: [c.jsxs("div", {
                className: "bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4",
                children: [c.jsx("h2", {
                    className: "text-lg font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2",
                    children: "Hero Section"
                }), c.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                    children: [c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                            children: "Your Name"
                        }), c.jsx("input", {
                            type: "text",
                            required: !0,
                            value: s.heroName,
                            onChange: l => i({
                                ...s,
                                heroName: l.target.value
                            }),
                            className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                            children: "Professional Title"
                        }), c.jsx("input", {
                            type: "text",
                            required: !0,
                            value: s.heroTitle,
                            onChange: l => i({
                                ...s,
                                heroTitle: l.target.value
                            }),
                            className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                        })]
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                        children: "Tagline"
                    }), c.jsx("input", {
                        type: "text",
                        required: !0,
                        value: s.heroTagline,
                        onChange: l => i({
                            ...s,
                            heroTagline: l.target.value
                        }),
                        className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                    })]
                })]
            }), c.jsxs("div", {
                className: "bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4",
                children: [c.jsx("h2", {
                    className: "text-lg font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2",
                    children: "About Section"
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                        children: "Professional Summary"
                    }), c.jsx("textarea", {
                        required: !0,
                        rows: 6,
                        value: s.aboutText,
                        onChange: l => i({
                            ...s,
                            aboutText: l.target.value
                        }),
                        className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm resize-y"
                    }), c.jsx("p", {
                        className: "mt-1 text-xs text-slate-500",
                        children: "Supports line breaks. Keep it professional and concise."
                    })]
                })]
            }), c.jsxs("div", {
                className: "bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4",
                children: [c.jsx("h2", {
                    className: "text-lg font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2",
                    children: "Contact & Social Links"
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                        children: "Location"
                    }), c.jsx("input", {
                        type: "text",
                        value: s.location,
                        onChange: l => i({
                            ...s,
                            location: l.target.value
                        }),
                        placeholder: "Kabul, Afghanistan",
                        className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                    })]
                }), c.jsxs("div", {
                    children: [c.jsx("label", {
                        className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                        children: "Contact Email"
                    }), c.jsx("input", {
                        type: "email",
                        required: !0,
                        value: s.contactEmail,
                        onChange: l => i({
                            ...s,
                            contactEmail: l.target.value
                        }),
                        className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                    })]
                }), c.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-4 pt-2",
                    children: [c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                            children: "GitHub URL"
                        }), c.jsx("input", {
                            type: "url",
                            value: s.socialLinks.github,
                            onChange: l => a("github", l.target.value),
                            className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                            children: "LinkedIn URL"
                        }), c.jsx("input", {
                            type: "url",
                            value: s.socialLinks.linkedin,
                            onChange: l => a("linkedin", l.target.value),
                            className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                            children: "Twitter URL"
                        }), c.jsx("input", {
                            type: "url",
                            value: s.socialLinks.twitter,
                            onChange: l => a("twitter", l.target.value),
                            className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                            children: "YouTube URL"
                        }), c.jsx("input", {
                            type: "url",
                            value: s.socialLinks.youtube,
                            onChange: l => a("youtube", l.target.value),
                            className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                            children: "Instagram URL"
                        }), c.jsx("input", {
                            type: "url",
                            value: s.socialLinks.instagram,
                            onChange: l => a("instagram", l.target.value),
                            className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                            children: "Facebook URL"
                        }), c.jsx("input", {
                            type: "url",
                            value: s.socialLinks.facebook,
                            onChange: l => a("facebook", l.target.value),
                            className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                            children: "Telegram URL"
                        }), c.jsx("input", {
                            type: "url",
                            value: s.socialLinks.telegram,
                            onChange: l => a("telegram", l.target.value),
                            className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                        })]
                    }), c.jsxs("div", {
                        children: [c.jsx("label", {
                            className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                            children: "Discord URL"
                        }), c.jsx("input", {
                            type: "url",
                            value: s.socialLinks.discord,
                            onChange: l => a("discord", l.target.value),
                            className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm"
                        })]
                    })]
                })]
            }), c.jsx("div", {
                className: "flex justify-end sticky bottom-6 z-10",
                children: c.jsx("button", {
                    type: "submit",
                    disabled: n,
                    className: "px-6 py-3 text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-xl shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 min-w-[150px] disabled:opacity-70",
                    children: n ? c.jsx("div", {
                        className: "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                    }) : c.jsxs(c.Fragment, {
                        children: [c.jsx(ES, {
                            className: "w-4 h-4"
                        }), "Save All Changes"]
                    })
                })
            })]
        })]
    })
}
  , KT = () => {
    const e = ca()
      , [t,n] = b.useState("")
      , [r,s] = b.useState("")
      , [i,o] = b.useState("")
      , [a,l] = b.useState(!1)
      , {user: u} = fa()
      , f = async d => {
        var h, y;
        if (d.preventDefault(),
        !u) {
            te.error("User not authenticated");
            return
        }
        if (r !== i) {
            te.error("New passwords do not match");
            return
        }
        if (r.length < 8) {
            te.error("Password must be at least 8 characters");
            return
        }
        l(!0);
        try {
            await yt.auth.changePassword({
                username: u.username,
                old_password: t,
                new_password: r
            }),
            te.success("Password changed successfully – redirecting…"),
            n(""),
            s(""),
            o(""),
            setTimeout( () => {
                e("/admin")
            }
            , 1e3)
        } catch (v) {
            const x = ((y = (h = v == null ? void 0 : v.response) == null ? void 0 : h.data) == null ? void 0 : y.error) || "Failed to change password";
            te.error(x)
        } finally {
            l(!1)
        }
    }
    ;
    return c.jsxs("div", {
        className: "max-w-md mx-auto space-y-6",
        children: [c.jsxs("div", {
            children: [c.jsxs(Ur, {
                to: "/admin",
                className: "inline-flex items-center gap-1 text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors mb-4",
                children: [c.jsx(F2, {
                    className: "w-4 h-4"
                }), "Back to Dashboard"]
            }), c.jsx("h1", {
                className: "text-2xl font-heading font-bold text-slate-900 dark:text-white",
                children: "Change Password"
            }), c.jsx("p", {
                className: "text-sm text-slate-500 dark:text-slate-400 mt-1",
                children: "Update your admin account password"
            })]
        }), c.jsxs("form", {
            onSubmit: f,
            className: "bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5",
            children: [c.jsxs("div", {
                children: [c.jsx("label", {
                    className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                    children: "Current Password"
                }), c.jsx("input", {
                    type: "password",
                    required: !0,
                    value: t,
                    onChange: d => n(d.target.value),
                    className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm",
                    placeholder: "••••••••"
                })]
            }), c.jsxs("div", {
                children: [c.jsx("label", {
                    className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                    children: "New Password"
                }), c.jsx("input", {
                    type: "password",
                    required: !0,
                    value: r,
                    onChange: d => s(d.target.value),
                    className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm",
                    placeholder: "Min. 8 characters"
                })]
            }), c.jsxs("div", {
                children: [c.jsx("label", {
                    className: "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1",
                    children: "Confirm New Password"
                }), c.jsx("input", {
                    type: "password",
                    required: !0,
                    value: i,
                    onChange: d => o(d.target.value),
                    className: "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all text-sm",
                    placeholder: "Re‑type new password"
                })]
            }), c.jsx("button", {
                type: "submit",
                disabled: a,
                className: "w-full px-6 py-3 text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-xl shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 disabled:opacity-70",
                children: a ? c.jsx("div", {
                    className: "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                }) : c.jsxs(c.Fragment, {
                    children: [c.jsx(Vg, {
                        className: "w-4 h-4"
                    }), "Update Password"]
                })
            })]
        })]
    })
}
  , qT = ({children: e}) => {
    const {isAuthenticated: t} = fa();
    return t ? c.jsx(c.Fragment, {
        children: e
    }) : c.jsx(Bc, {
        to: "/admin/login",
        replace: !0
    })
}
;
function GT() {
    return c.jsx(Ib, {
        children: c.jsx(Fb, {
            children: c.jsx(_2, {
                children: c.jsxs(rb, {
                    future: {
                        v7_startTransition: !0,
                        v7_relativeSplatPath: !0
                    },
                    children: [c.jsx(Mb, {
                        position: "top-right",
                        richColors: !0
                    }), c.jsxs(th, {
                        children: [c.jsx(jt, {
                            path: "/",
                            element: c.jsx(MT, {})
                        }), c.jsx(jt, {
                            path: "/admin/login",
                            element: c.jsx(IT, {})
                        }), c.jsx(jt, {
                            path: "/admin/change-password",
                            element: c.jsx(KT, {})
                        }), c.jsx(jt, {
                            path: "/admin/*",
                            element: c.jsx(qT, {
                                children: c.jsx(FT, {
                                    children: c.jsxs(th, {
                                        children: [c.jsx(jt, {
                                            index: !0,
                                            element: c.jsx(VT, {})
                                        }), c.jsx(jt, {
                                            path: "projects",
                                            element: c.jsx(UT, {})
                                        }), c.jsx(jt, {
                                            path: "categories",
                                            element: c.jsx($T, {})
                                        }), c.jsx(jt, {
                                            path: "skills",
                                            element: c.jsx(HT, {})
                                        }), c.jsx(jt, {
                                            path: "content",
                                            element: c.jsx(WT, {})
                                        })]
                                    })
                                })
                            })
                        }), c.jsx(jt, {
                            path: "*",
                            element: c.jsx(Bc, {
                                to: "/",
                                replace: !0
                            })
                        })]
                    })]
                })
            })
        })
    })
}
const YT = Z0(document.getElementById("root"));
YT.render(c.jsx(GT, {}));
