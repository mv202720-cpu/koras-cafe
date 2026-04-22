import { c as createLucideIcon, at as useAuthStore, u as useNavigate, r as reactExports, j as jsxRuntimeExports, b as Button, k as ue, au as User, i as Separator } from "./index-BO_ZlIWz.js";
import { I as Input } from "./input-By7iz7L1.js";
import { L as Label } from "./label-yALAPCT-.js";
import { S as Star } from "./star-BfiD9dU_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode);
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validateForm(mode, form) {
  const errors = {};
  if (mode === "signup" && !form.name.trim()) {
    errors.name = "Name is required";
  }
  if (!form.email) {
    errors.email = "Email is required";
  } else if (!validateEmail(form.email)) {
    errors.email = "Enter a valid email address";
  }
  if (!form.password) {
    errors.password = "Password is required";
  } else if (form.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }
  if (mode === "signup") {
    if (!form.confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
    } else if (form.password !== form.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }
  }
  return errors;
}
function AuthPage() {
  const { isLoggedIn, user, login, logout } = useAuthStore();
  const navigate = useNavigate();
  const [mode, setMode] = reactExports.useState("login");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [showConfirm, setShowConfirm] = reactExports.useState(false);
  const [forgotClicked, setForgotClicked] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: void 0 }));
    }
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(mode, form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    login({
      name: form.name.trim() || "Food Lover",
      phone: "9876543210",
      email: form.email.trim().toLowerCase()
    });
    ue.success(
      mode === "login" ? "Welcome back! 👋" : "Account created! Welcome to Koras Cafe 🎉"
    );
    void navigate({ to: "/" });
  };
  function switchMode(next) {
    setMode(next);
    setErrors({});
    setForgotClicked(false);
  }
  if (isLoggedIn && user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-sm mx-auto px-4 py-12 text-center",
        "data-ocid": "auth.profile_page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-3xl font-bold text-primary-foreground mx-auto mb-4 shadow-elevated", children: user.name.charAt(0).toUpperCase() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground font-display", children: user.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: user.email }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: user.phone }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 bg-card rounded-2xl border border-border p-5 text-left space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-foreground text-sm", children: "Account Options" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: [
              { label: "My Orders", icon: "📦" },
              { label: "Saved Addresses", icon: "📍" },
              { label: "Refer a Friend", icon: "🎁" },
              { label: "Help & Support", icon: "💬" }
            ].map((opt, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": `auth.menu_item.${i + 1}`,
                className: "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted transition-smooth text-left",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: opt.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: opt.label })
                ]
              },
              opt.label
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              "data-ocid": "auth.logout_button",
              variant: "outline",
              className: "mt-5 w-full rounded-xl border-destructive text-destructive hover:bg-destructive/10 font-semibold",
              onClick: () => {
                logout();
                ue.success("Logged out successfully");
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 14, className: "mr-2" }),
                "Logout"
              ]
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-sm mx-auto px-4 py-10", "data-ocid": "auth.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3 shadow-elevated", children: "K" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground font-display", children: mode === "login" ? "Welcome Back 👋" : "Join Koras Cafe 🥟" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: mode === "login" ? "Sign in to track orders and more" : "Create your account to get started" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex bg-muted rounded-xl p-1 mb-6", children: ["login", "signup"].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": `auth.${tab}_tab`,
        onClick: () => switchMode(tab),
        className: `flex-1 py-2 text-sm font-semibold rounded-lg transition-smooth capitalize ${mode === tab ? "bg-card text-foreground shadow-subtle" : "text-muted-foreground"}`,
        children: tab === "login" ? "Login" : "Sign Up"
      },
      tab
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", noValidate: true, children: [
      mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "auth-name",
            className: "text-sm font-semibold text-foreground",
            children: "Full Name"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            User,
            {
              size: 14,
              className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "auth-name",
              "data-ocid": "auth.name_input",
              type: "text",
              placeholder: "Rahul Sharma",
              value: form.name,
              onChange: (e) => update("name", e.target.value),
              className: `pl-8 rounded-xl h-11 border-border bg-card ${errors.name ? "border-destructive" : ""}`
            }
          )
        ] }),
        errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            "data-ocid": "auth.name_field_error",
            className: "text-xs text-destructive mt-0.5",
            children: errors.name
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "auth-email",
            className: "text-sm font-semibold text-foreground",
            children: "Email"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "auth-email",
            "data-ocid": "auth.email_input",
            type: "email",
            placeholder: "rahul@example.com",
            value: form.email,
            onChange: (e) => update("email", e.target.value),
            className: `rounded-xl h-11 border-border bg-card ${errors.email ? "border-destructive" : ""}`
          }
        ),
        errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            "data-ocid": "auth.email_field_error",
            className: "text-xs text-destructive mt-0.5",
            children: errors.email
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "auth-password",
              className: "text-sm font-semibold text-foreground",
              children: "Password"
            }
          ),
          mode === "login" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "auth.forgot_password_button",
              className: "text-xs text-primary hover:underline",
              onClick: () => setForgotClicked(true),
              children: "Forgot Password?"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "auth-password",
              "data-ocid": "auth.password_input",
              type: showPassword ? "text" : "password",
              placeholder: "••••••••",
              value: form.password,
              onChange: (e) => update("password", e.target.value),
              className: `rounded-xl h-11 border-border bg-card pr-10 ${errors.password ? "border-destructive" : ""}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "auth.toggle_password_button",
              onClick: () => setShowPassword(!showPassword),
              className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground",
              "aria-label": "Toggle password visibility",
              children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
            }
          )
        ] }),
        errors.password && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            "data-ocid": "auth.password_field_error",
            className: "text-xs text-destructive mt-0.5",
            children: errors.password
          }
        ),
        forgotClicked && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            "data-ocid": "auth.forgot_password_info",
            className: "text-xs text-muted-foreground mt-1 bg-muted px-3 py-2 rounded-lg",
            children: "🔒 Feature coming soon! For now, contact us on WhatsApp."
          }
        )
      ] }),
      mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "auth-confirm",
            className: "text-sm font-semibold text-foreground",
            children: "Confirm Password"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "auth-confirm",
              "data-ocid": "auth.confirm_password_input",
              type: showConfirm ? "text" : "password",
              placeholder: "••••••••",
              value: form.confirmPassword,
              onChange: (e) => update("confirmPassword", e.target.value),
              className: `rounded-xl h-11 border-border bg-card pr-10 ${errors.confirmPassword ? "border-destructive" : ""}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "auth.toggle_confirm_button",
              onClick: () => setShowConfirm(!showConfirm),
              className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground",
              "aria-label": "Toggle confirm password visibility",
              children: showConfirm ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
            }
          )
        ] }),
        errors.confirmPassword && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            "data-ocid": "auth.confirm_password_field_error",
            className: "text-xs text-destructive mt-0.5",
            children: errors.confirmPassword
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          "data-ocid": "auth.submit_button",
          className: "w-full bg-primary text-primary-foreground font-bold rounded-xl h-12 text-base shadow-subtle hover:opacity-90 transition-smooth",
          children: mode === "login" ? "Sign In" : "Create Account"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground", children: [
      mode === "login" ? "New here? " : "Already have an account? ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": "auth.toggle_mode_button",
          className: "text-primary font-semibold hover:underline",
          onClick: () => switchMode(mode === "login" ? "signup" : "login"),
          children: mode === "login" ? "Sign Up" : "Login"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "auth.social_proof",
        className: "mt-6 bg-secondary/60 rounded-2xl border border-border p-4 flex items-center gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex -space-x-2 shrink-0", children: ["🧑", "👩", "👦"].map((emoji) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-8 h-8 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-sm",
              children: emoji
            },
            emoji
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 mb-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                size: 11,
                className: s <= 4 ? "text-accent fill-accent" : "text-muted-foreground"
              },
              `star-${s}`
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground font-medium leading-snug", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "500+ food lovers" }),
              " have joined Koras Cafe"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 18, className: "text-primary shrink-0" })
        ]
      }
    )
  ] });
}
export {
  AuthPage as default
};
