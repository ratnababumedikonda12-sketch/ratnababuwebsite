const mrSupabase = window.supabase.createClient(
  "https://yleehlzzjuofzxpwxugb.supabase.co",
  "sb_publishable_Pt3RaUwAXJzs2GPdybDTjQ_T80XWOFN"
);

let mrOtpPurpose = "login";

function mrStatus(message) {
  document.getElementById("mrAuthStatus").innerText = message;
}

function mrEmail() {
  return document.getElementById("mrEmail").value.trim();
}

function mrPassword() {
  return document.getElementById("mrPassword").value;
}

function mrOtp() {
  return document.getElementById("mrOTP").value.trim();
}

async function mrSignUp() {
  mrOtpPurpose = "signup";
  const { data, error } = await mrSupabase.auth.signUp({
    email: mrEmail(),
    password: mrPassword()
  });

  if (error) return mrStatus(error.message);
  mrStatus("Account created. Check your email for verification OTP.");
}

async function mrPasswordLogin() {
  const { data, error } =
    await mrSupabase.auth.signInWithPassword({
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
  const { data, error } = await mrSupabase.auth.verifyOtp({
    email: mrEmail(),
    token: mrOtp(),
    type: mrOtpPurpose
  });

  if (error) return mrStatus(error.message);
  mrStatus("Email verified. MR AI login successful!");
}

async function mrForgotPassword() {
  mrOtpPurpose = "recovery";

  const { error } =
    await mrSupabase.auth.resetPasswordForEmail(mrEmail());

  if (error) return mrStatus(error.message);
  mrStatus("Password reset OTP sent to your email.");
}

async function mrResetPassword() {
  const { error } = await mrSupabase.auth.verifyOtp({
    email: mrEmail(),
    token: mrOtp(),
    type: "recovery"
  });

  if (error) return mrStatus(error.message);

  const result = await mrSupabase.auth.updateUser({
    password: document.getElementById("mrNewPassword").value
  });

  if (result.error) return mrStatus(result.error.message);
  mrStatus("Password changed successfully!");
}

async function mrLogout() {
  const { error } = await mrSupabase.auth.signOut();
  mrStatus(error ? error.message : "Logged out successfully.");
}

function mrUpdateAuthUI(session) {
  const app = document.getElementById("mrAIApp");
  const panel = document.getElementById("mrAuthPanel");

  if (app) app.style.display = session ? "block" : "none";
  if (panel) panel.style.display = session ? "none" : "block";

  if (session) {
    mrStatus("Logged in: " + session.user.email);
  } else {
    mrStatus("Please login to MR AI.");
  }
}

mrSupabase.auth.onAuthStateChange((event, session) => {
  mrUpdateAuthUI(session);
});

mrSupabase.auth.getSession().then(({ data, error }) => {
  if (error) {
    mrStatus(error.message);
    return;
  }
  mrUpdateAuthUI(data.session);
});
