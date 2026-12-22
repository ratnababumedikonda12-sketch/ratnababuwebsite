const mrSupabase = window.mrSupabase = window.supabase.createClient(
  "https://yleehlzzjuofzxpwxugb.supabase.co",
  "sb_publishable_Pt3RaUwAXJzs2GPdybDTjQ_T80XWOFN",
  {
    auth: {
      persistSession: true,
      storage: window.sessionStorage,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);
let mrOtpPurpose = "login";
async function mrSignUp() {
  const { data, error } = await mrSupabase.auth.signUp({
    email: mrEmail(),
    password: mrPassword()
  });

  if (error) return mrStatus(error.message);

  if (data.session) {
    mrStatus("Account created! MR AI login successful.");
  } else {
    mrStatus("Account created. Please verify your email.");
  }
}

function mrStatus(message) {
  const el = document.getElementById("mrAuthStatus");
  if (el) el.innerText = message;
}

function mrEmail() {
  return document.getElementById("mrEmail").value.trim();
}

function mrPassword() {
  return document.getElementById("mrPassword").value;
}

function mrOtp() {
  return document.getElementById("mrOTP")?.value.trim() || "";
}

async function mrPasswordLogin() {
  const { data, error } = await mrSupabase.auth.signInWithPassword({
    email: mrEmail(),
    password: mrPassword()
  });
  if (error) return mrStatus(error.message);
  mrStatus("Login successful! Welcome to MR AI.");
}

async function mrSendOTP() {
  mrOtpPurpose = "login";
  const { error } = await mrSupabase.auth.signInWithOtp({
    email: mrEmail(),
    options: { shouldCreateUser: false }
  });
  if (error) return mrStatus(error.message);
  mrStatus("Login OTP sent. Check your email.");
}

async function mrVerifyOTP() {
  const { error } = await mrSupabase.auth.verifyOtp({
    email: mrEmail(),
    token: mrOtp(),
    type: mrOtpPurpose
  });
  if (error) return mrStatus(error.message);
  mrStatus("Email verified. MR AI login successful!");
}

async function mrForgotPassword() {
  const email = mrEmail();

  if (!email) {
    return mrStatus("Please enter your email address.");
  }

  const { error } = await mrSupabase.auth.resetPasswordForEmail(email, {
    redirectTo: "https://ratnababumedikonda12-sketch.github.io/ratnababuwebsite/"
  });

  if (error) return mrStatus(error.message);

  mrStatus("Password reset link sent. Please check your email.");
}

async function mrResetPassword() {
  const newPassword =
    document.getElementById("mrNewPassword").value;

  if (newPassword.length < 6) {
    return mrStatus("Password must be at least 6 characters.");
  }

  const { error } = await mrSupabase.auth.updateUser({
    password: newPassword
  });

  if (error) return mrStatus(error.message);

  mrStatus("Password changed successfully! Please login again.");

  document.getElementById("mrNewPassword").value = "";
  await mrSupabase.auth.signOut();
}

async function mrLogout() {
  const { error } = await mrSupabase.auth.signOut();
  if (error) mrStatus(error.message);
}

function mrUpdateAuthUI(session) {
  if (document.body) document.body.classList.remove("rw-locked");
const app = null;
  const panel = document.getElementById("mrAuthPanel");
  const profileStatus = document.getElementById("profileStatus");
  const profileEmail = document.getElementById("profileEmail");
  const profileLogout = document.getElementById("profileLogout");

  if (app) app.style.display = session ? "block" : "none";
  if (panel) panel.style.display = session ? "none" : "block";

  if (session) {
    mrStatus("Login successful! Welcome to MR AI.");
    if (profileStatus) profileStatus.innerText = "MR AI login active.";
    if (profileEmail) {
      profileEmail.innerText = "Email: " + session.user.email;
      profileEmail.style.display = "block";
    }
    if (profileLogout) profileLogout.style.display = "inline-block";
  } else {
    mrStatus("MR AI is ready. Ask your question.");
    if (profileStatus) profileStatus.innerText = "MR AI is ready without login.";
    if (profileEmail) profileEmail.style.display = "none";
    if (profileLogout) profileLogout.style.display = "none";
  }
}

mrSupabase.auth.onAuthStateChange((event, session) => {
  mrUpdateAuthUI(session);

  if (event === "PASSWORD_RECOVERY") {
    const panel = document.getElementById("mrPasswordResetPanel");
    if (panel) panel.style.display = "block";
    mrStatus("Enter your new password.");
  }
});

mrSupabase.auth.getSession().then(({ data, error }) => {
  if (error) {
    mrStatus(error.message);
    return;
  }
  mrUpdateAuthUI(data.session);
});
