import i18n, { changeLanguage } from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
      en: {
            translation: {
                  welcome: "Welcome",
                  changeLanguage: "Change Language",
                  stepIntoTheWorldOfBeam: "Step into the world of Beam !",
                  loginToYourAccount: " Login to your Account",
                  mobileNumber: "Mobile Number *",
                  password: "Password",
                  login: "Login",
                  forgotPassword: "Forgot Password?",
                  clickHere: "Click here",
                  newUser: "New User",
                  signUp: "Signup",
                  byContinuing: "By continuing, you agree to our Beam's ",
                  termsAndConditions: "Terms & Conditions",
                  and: " and ",
                  privacyPolicy: "Privacy Policy",
                  preferredlang: "Choose Your Preferred Language to Continue...",
                  yourBeamAdventureBeginsHere: "Your Beam Adventure begins here",
                  createYourBeamAccount: "Create your Beam Account",
                  emailId: "Email Id",
                  firstName: "First Name",
                  lastName: "Last Name",
                  registerNow: "Register Now!",
                  alreadyHaveAnAccount: "Already have an account?",
                  recoverYourAccount: "Recover Your Account",
                  enterVerificationCode: "Enter the Verification Code",
                  receiveVerificationCode: "Enter your Email to receive a Verification Code",
                  enterCode: "Enter Code",
                  validateCode: "Validate Code",
                  getCode: "Get Code",
                  backToLogin: "Back to Login",
                  setNewPassword: "Set Your New Password",
                  createNewPassword: "Create a Secure Password to Protect your Account",
                  newPassword: "New Password",
                  confirmNewPassword: "Confirm New Password",
                  resetPassword: "Reset Password",
                  verificationCodeSent: "Verification code dispatched to your mobile via SMS",
                  passwordUpdated: "All set! Your password has been updated.",
                  passwordNotMatch: "Passwords doesn't match !",
                  loginSuccess: "Login Successfull !",
                  beamJourneyBegins: "Hooray! Your Beam journey begins now.",
                  accountRegCompleted: "Account Registration Completed.",
                  errorRetrievingData: "Error in retrieving the data",
                  errorStoringData: "Error in storing the data",
                  forbiddenChars: "Forbidden characters are not allowed!",
                  passwordRegex1: "Note: Password should be minimum of 8 chars, with 1 uppercase, ",
                  passwordRegex2: "1 lowercase, 1 digit and 1 special character",
                  dob: 'Date Of Birth',
                  userName: 'Username',
                  registerationSuccessfully: 'Take a deep breath… You’re in! Welcome to Beam.',
                  mobileNumberAlreadyExist: 'Déjà vu?This mobile number is already registered. Try logging in!',
                  emailIdAlreadyExist: 'Déjà vu? This email is already registered. Try logging in!',
                  userNameAlreadyExist: 'This username is already flying high with someone else. Try another name!',
                  pleaseFillEmailIdAndPassword: 'Please fill E-mail and Password',
                  termsAndCondition: `Terms and Conditions`,
                  termsAndConditionContent: `
Welcome to Beam App! These Terms and Conditions Terms govern your access to and use of our application, services, and content (collectively, the "Services"). By using the Services, you agree to these Terms. If you do not agree, please refrain from using the Services.

1. Acceptance of Terms

By accessing or using Beam App, you confirm that you are at least 18 years old or have the permission of a parent or guardian to use the app. You also agree to comply with these Terms and all applicable laws and regulations.

2. Health Disclaimer

The Services are intended to promote relaxation, mindfulness, and general well-being. However, they are not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider before beginning any new exercise, meditation, or wellness program.

If you experience any discomfort, dizziness, or health concerns while using the app, discontinue use and consult a healthcare professional.

3. User Accounts

You may be required to create an account to access certain features of the app.

You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.

You agree to provide accurate, complete, and up-to-date information when creating an account.

4. Subscription and Payments

Certain features of the app may require a subscription. Subscription fees will be disclosed prior to purchase.

Payments are processed through third-party platforms, and you agree to abide by their terms and conditions.

Subscriptions may automatically renew unless canceled in accordance with the cancellation policy detailed in your subscription settings.

5. Prohibited Conduct

You agree not to:

Use the Services for unlawful or fraudulent purposes.

Upload, post, or share any content that is offensive, defamatory, or infringes on the rights of others.

Interfere with the operation of the Services or attempt to gain unauthorized access to our systems.

6. Intellectual Property

All content, features, and functionality provided through the app, including text, graphics, logos, and software, are owned by [Your Company Name] or its licensors and are protected by copyright, trademark, and other intellectual property laws.

You may not reproduce, distribute, or use the content for commercial purposes without our explicit permission.

7. Third-Party Links and Services

The app may include links to third-party websites or services. We do not endorse or assume responsibility for any third-party content, products, or services. Use third-party services at your own risk.

8. Termination

We reserve the right to suspend or terminate your access to the app at our discretion, without notice, for any breach of these Terms or other conduct deemed inappropriate.

9. Limitation of Liability

To the maximum extent permitted by law, SpearheadSolutionssolutions shall not be liable for any damages arising out of or related to your use or inability to use the app.

`,
                  privacyPolicyContent: `
1. Information We Collect
We may collect and process the following types of information:

a. Personal Information:
Name, email address, and any other details you provide during account creation or subscription.
b. Non-Personal Information:

Usage data such as app interactions, features used, and session duration.
Device data including IP address, operating system, and browser type.
c. Health and Wellness Data (Optional):

Information you input for tracking meditation sessions, mood, or other wellness metrics.
2. How We Use Your Information
We may use the information collected for the following purposes:

To personalize your experience and deliver tailored meditation content.
To improve app functionality, performance, and user satisfaction.
To communicate updates, promotions, or other important information.
To analyze app usage trends and improve our services.
3. Sharing Your Information
We do not sell, trade, or rent your personal information to others. We may share information in the following situations:

With Service Providers: Trusted third-party providers who assist with app functionality (e.g., analytics, notifications).
For Legal Reasons: When required by law or to protect the rights, safety, and property of [Your Meditation App Name] and its users.
4. Data Security
We implement industry-standard security measures to protect your data. However, no method of transmission or storage is 100% secure, and we cannot guarantee absolute security.

5. Your Privacy Choices
You have the right to:

Access, modify, or delete your account information within the app.
Opt-out of receiving marketing communications by following the unsubscribe link in emails.
Restrict or limit the data you provide by adjusting your app preferences.
6. Third-Party Links
Our app may contain links to third-party websites or services. We are not responsible for the privacy practices or content of these external sites.

7. Children's Privacy
Our app is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13.

8. Changes to This Privacy Policy
We may update this policy periodically. The updated version will be indicated by the "Last Updated" date at the top of this page. Continued use of the app signifies your acceptance of the updated policy.

9. Contact Us
If you have any questions or concerns about this Privacy Policy, please contact us at:
Email: SpearheadSolutionssolutions.com
Address: 23/13 kamarajar street,coimbatore`,
                  privacyPolicy: 'Privacy Policy',
                  support: 'Support and Assistance',
                  supportContent: `
1. Frequently Asked Questions (FAQ):
Before reaching out, visit our Help Center or FAQ section in the app for quick answers to common questions, including:

How to reset your password.
Troubleshooting app performance issues.
Subscription and payment details.
2. Customer Support Team:
For personalized assistance, contact our support team through the following channels:

Email: SpearheadSolutionssolutions.com
Phone: 9677806554
Live Chat: Accessible directly within the app under the "Support" section.
3. Feedback and Suggestions:
We value your feedback to help improve our app and services. Use the "Feedback" option in the app settings to share your thoughts, suggestions, or report issues.

4. Technical Assistance:
If you experience technical difficulties, ensure that:

You are using the latest version of the app.
Your device meets the minimum system requirements.
You have a stable internet connection.
For further troubleshooting, contact our technical team via the Support section in the app. Provide a detailed description of the issue, including screenshots if possible.

5. Response Time:
We aim to respond to all inquiries within 24-48 hours. However, response times may vary during weekends and holidays.`,
                  chooseAnOption: 'Choose an option',
                  takePhoto: 'Take Photo',
                  chooseFromGallery: 'Choose From Gallery',
                  cancel: 'Cancel',
                  letsStart: `Let's start`,
                  emailAndPasswordMismatch: 'Nope!! That combo’s not working. Email Id and password mismatch',
                  pleaseCheckYourInternetConnection: 'Please Check Your Internet Connection',
                  serverNotReachable: 'Server not reachable. Kindly try after sometime',
                  pleaseContactAdmin: 'Please Contact Admin',
                  UserDetailsMismatch: 'User Details Mismatch',
                  OtpVerifiedSucesfully: 'OTP Verified Successfully',
                  OtpVerificationError: 'OTP Verification Error',
                  OtpSendError: 'OTP send Error',
                  ResetPasswordError: 'Password Reset Error',
                  signInError: 'Sign In Error',
                  otpSendTOEmail: 'Otp send to your mail id',
                  singInInProgress: 'Sign-in in progress...',
                  signInCanceled: 'Sign in cancelled',
                  youHaveNoAccountPleaseRegister: 'You have no account in Beam, Please to register',
                  WelcomeDetailsFetchSuccessfully: 'Welcomes to Beam App',
                  RecommededQuestionsDataFetchSuccessfully: 'Recommeded Questions Data Fetch Successfully',
                  dataFetchError: 'Data Fetch Error',
                  recommendedAnswerStoreSuccessfully: 'Recommended Answer Store Successfully',
                  userPreferenceUpdateError: 'User Preference Update Error',
                  signInWithGoodle: 'Sign in with Google',
                  iAgreeToThe: 'I Agree To The',
                  errorRemoveDataFromAsyncStorage: 'Error Async Storage Data Remove',
                  loginFailed: 'Oops! We couldn’t find an account with that email. Ready to join us? Sign up now!',
                  invalidGmail: 'Invalid Email ID',
                  emailRequired: 'Email id Mandatory',
                  MobileNumbercharacterslength: 'Mobile number must be between 10 and 15 characters',
                  MobileNumberIsRequired: 'Mobile Number Is Required',
                  usernameIsTooLong: 'Username is too long',
                  usernameIsEmpty: 'username is Mandatory',
                  firstnameIsTooLong: 'Firstname is too long',
                  lastnameIsTooLong: 'Lastname is too long',
                  passwordIsTooLong: 'Password is too long',
                  passwordIdMandatory: 'Password is mandatory',
                  confirmpasswordIsTooLong: 'Confirm password is too long',
                  confirmpasswordIdMandatory: 'Confirm password is mandatory',
                  emailIdIsTooLong: 'Email ID is too long',
                  pleaseFillThePasscode: 'Please Fill the Passcoode',
                  invalidPasscode: 'Invalid Passcode',
                  PleaseFillInAllMandatoryFields: 'Please fill in all mandatory fields',
                  PasswordIncorrect: 'Password Incorrect',
                  AccountLockedDueTOTooManyFailedLoginAttempts: 'Account Locked Due TO Too Many Failed Login Attempts',
                  recentlyUsed: 'Recently Used:',
                  popularChoice: 'Popular Choices:',
                  hello: 'Hello',
                  welcomeTOBeam: 'Welcome to Beam,',
                  howCanWeBrightenYourDay: '! How can we brighten your day?',
                  todaysFocus: `Today's Focus`,
                  yourSubscriptionWillEndSoon: 'Your Subscription will end soon. Please do pre subscription',
                  skipForNow: 'Skip for now',
                  subscribe: 'Subscribe',
                  howAreYouFeeling: 'How Are You Feeling?',
                  tired: 'Tired',
                  stress: 'Stress',
                  breathe: 'Breathe',
                  sleep: 'Sleep',
                  category: 'Category',
                  subCategory: 'SubCategory',
                  title: 'Title',
                  narrator: 'Narrator',
                  author: 'Author',
                  loading: 'Loading',
                  favorite: 'Favorite',
                  profile: 'Profile',
                  settings: 'Settings',
                  notification: 'Notification',
                  logout: 'Logout',
                  language: 'Language',
                  timer: 'Timer',
                  changePassword: 'Change Password',
                  episodeNO: 'Episode No: ',
                  stressReleifActivity: 'Stress relief activity •',
                  freeSubscriptionIsComplete: 'Free subscription completed. Subscribe for exclusive programs.',
                  video: 'Video',
                  audio: 'Audio',
                  week: 'Week',
                  month: 'Month',
                  total: 'Total',
                  joinDate: 'Join Date : ',
                  planStatus: 'Plan Status : ',
                  activity: 'Activity',
                  age: 'Age',
                  subscription: 'Subscription',
                  chooseOption: 'Choose Option',
                  sunday: 'Sunday',
                  monday: 'Monday',
                  tuesday: 'Tuesday',
                  wednesday: 'Wednesday',
                  thursday: 'Thursday',
                  friday: 'Friday',
                  saturday: 'Saturday',
                  noAccountFound: 'No Account Found',
                  looksLikeyourenewhereWanttocreateanaccount: `Looks like you're new here. Want to create an account?`,
                  more: 'More',
                  timer: 'Timer',
                  start: 'Start',
                  stop: 'Stop',
                  feedback: 'Feedback',
                  rate: 'Rate',
                  remarks: 'Remarks',
                  submit: 'Submit',
                  yourFeedbackIncompletePleaseRateExperienceLeaveCommentRemarkField: 'Your feedback is incomplete! Please rate your experience and leave a comment in the remarks field.',
                  remainders: 'Remainders',
                  autoPlayMode: 'Auto Play Mode: ',
                  audioOnlyMode: 'Audio Only Mode: ',
                  darkMode: 'Dark Mode: ',
                  on: 'ON',
                  off: 'OFF',
                  time: 'Time',
                  programme: 'Programme',
                  reminders: 'Reminders',
                  active: 'Active',
                  reminderType: 'ReminderType',
                  Time: 'Time',
                  true: 'True',
                  false: 'False'
            },
      },

      fr: {
            translation: {
                  welcome: "Bienvenue",
                  changeLanguage: "changer de langue",
                  stepIntoTheWorldOfBeam: "Entrez dans le monde de Beam !",
                  loginToYourAccount: "Connectez-vous à votre compte",
                  mobileNumber: "Numéro de portable",
                  password: "Mot de passe",
                  login: "Seconnecter",
                  forgotPassword: "Mot de passe oublié?",
                  clickHere: "Cliquez ici",
                  newUser: "Nouvel utilisateur",
                  signUp: "S'inscrire",
                  byContinuing: "En continuant, vous acceptez nos conditions d'utilisation de Beam ",
                  termsAndConditions: "termes et conditions",
                  and: "et",
                  privacyPolicy: "politique de confidentialité",
                  preferredlang: "Choisissez votre langue préférée pour continuer...",
                  yourBeamAdventureBeginsHere: "votre Aventure Beam commence ci",
                  createYourBeamAccount: "Créez votre compte Beam",
                  emailId: "Id E-mail",
                  firstName: "PréNom",
                  lastName: "Nom de famille",
                  registerNow: "S'inscrire Maintenant!",
                  alreadyHaveAnAccount: "Avez déjà un compte?",
                  recoverYourAccount: "Récupérer Votre Compte",
                  enterVerificationCode: "Entrez le Code de Vérification",
                  receiveVerificationCode: "Entrez votre e-mail pour recevoir un Code de Vérification",
                  enterCode: "Entrez Code",
                  validateCode: "Valider Code",
                  getCode: "Obtenez Code",
                  backToLogin: "Retour à la Connexion",
                  setNewPassword: "Définir un Nouveau mot de Passe",
                  createNewPassword: "Créez un Nouveau mot de Passe",
                  newPassword: "Nouveau mot de passe",
                  confirmNewPassword: "Confirmer le Nouveau mot de passe",
                  resetPassword: "Réinitialiser le mot de passe",
                  verificationCodeSent: "Code de vérification envoyé par e-mail",
                  passwordUpdated: "Tout est prêt ! Votre mot de passe a été mis à jour.",
                  passwordNotMatch: "Les mots de passe ne correspondent pas !",
                  loginSuccess: "Connexion réussie !",
                  beamJourneyBegins: "Hourra ! Votre voyage Beam commence maintenant.",
                  accountRegCompleted: "Enregistrement du compte terminé.",
                  errorRetrievingData: "Erreur lors de la récupération des données",
                  errorStoringData: "Erreur lors du stockage des données",
                  forbiddenChars: "Les caractères interdits ne sont pas autorisés !",
                  passwordRegex1: "Remarque : Le mot de passe doit contenir au minimum 8 caractères, dont 1 majuscule, ",
                  passwordRegex2: "1 minuscule, 1 chiffre et 1 caractère spécial",
                  dob: 'date de naissance',
                  userName: "'Nom d'utilisateur'",
                  registerationSuccessfully: 'Respirez profondément… Vous y êtes ! Bienvenue chez Beam.',
                  mobileNumberAlreadyExist: 'Déjà vu ? Ce numéro de mobile est déjà enregistré. Essayez de vous connecter !',
                  emailIdAlreadyExist: 'Du déjà-vu ? Cet e-mail est déjà enregistré. Essayez de vous connecter !',
                  userNameAlreadyExist: "'Ce nom d'utilisateur est déjà tendance auprès de quelqu'un d'autre. Essayez un autre nom !'",
                  pleaseFillEmailIdAndPassword: 'Please fill E-mail and Password',
                  termsAndCondition: `
Conditions Générales d'Utilisation

Bienvenue sur l'application Beam ! Ces Conditions Générales d'Utilisation (les "Conditions") régissent votre accès et votre utilisation de notre application, de nos services et de notre contenu (collectivement, les "Services"). En utilisant les Services, vous acceptez ces Conditions. Si vous n'êtes pas d'accord, veuillez ne pas utiliser les Services.

Acceptation des Conditions

En accédant à ou en utilisant l'application Beam, vous confirmez avoir au moins 18 ans ou avoir l'autorisation d'un parent ou d'un tuteur pour utiliser l'application. Vous acceptez également de respecter ces Conditions ainsi que toutes les lois et réglementations applicables.

Clause de non-responsabilité relative à la santé

Les Services sont destinés à promouvoir la relaxation, la pleine conscience et le bien-être général. Cependant, ils ne remplacent pas les conseils, diagnostics ou traitements médicaux professionnels. Consultez toujours un professionnel de santé qualifié avant de commencer un nouveau programme d'exercice, de méditation ou de bien-être.

Si vous ressentez un inconfort, des vertiges ou des préoccupations liées à votre santé en utilisant l'application, arrêtez immédiatement et consultez un professionnel de santé.

Comptes Utilisateur

Vous pourriez être amené à créer un compte pour accéder à certaines fonctionnalités de l'application.

Vous êtes responsable de la confidentialité de vos identifiants de compte et de toutes les activités effectuées depuis votre compte.

Vous acceptez de fournir des informations exactes, complètes et à jour lors de la création de votre compte.

Abonnements et Paiements

Certaines fonctionnalités de l'application peuvent nécessiter un abonnement. Les frais d'abonnement seront divulgués avant l'achat.

Les paiements sont traités par des plateformes tierces, et vous acceptez de respecter leurs termes et conditions.

Les abonnements peuvent se renouveler automatiquement à moins d'être annulés conformément à la politique d'annulation détaillée dans vos paramètres d'abonnement.

Conduite Interdite

Vous acceptez de ne pas :

Utiliser les Services à des fins illégales ou frauduleuses.

Télécharger, publier ou partager du contenu offensant, diffamatoire ou portant atteinte aux droits d'autrui.

Perturber le fonctionnement des Services ou tenter d'accéder illégalement à nos systèmes.

Propriété Intellectuelle

Tout le contenu, les fonctionnalités et les services proposés via l'application, y compris les textes, graphiques, logos et logiciels, sont la propriété de [Nom de votre entreprise] ou de ses concédants et sont protégés par des lois sur le droit d'auteur, les marques et d'autres droits de propriété intellectuelle.

Vous ne pouvez pas reproduire, distribuer ou utiliser ce contenu à des fins commerciales sans notre autorisation explicite.

Liens et Services Tiers

L'application peut inclure des liens vers des sites ou services tiers. Nous ne cautionnons ni n'assumons la responsabilité de tout contenu, produit ou service tiers. Utilisez ces services tiers à vos propres risques.

Résiliation

Nous nous réservons le droit de suspendre ou de résilier votre accès à l'application, à notre discrétion, sans préavis, en cas de violation de ces Conditions ou de tout comportement jugé inapproprié.

Limitation de Responsabilité

Dans la limite maximale autorisée par la loi, SpearheadSolutionssolutions ne pourra être tenu responsable de tout dommage résultant de ou lié à votre utilisation ou incapacité à utiliser l'application.`,
                  privacyPolicyContent: `
1. Information We Collect
We may collect and process the following types of information:

a. Personal Information:
Name, email address, and any other details you provide during account creation or subscription.
b. Non-Personal Information:

Usage data such as app interactions, features used, and session duration.
Device data including IP address, operating system, and browser type.
c. Health and Wellness Data (Optional):

Information you input for tracking meditation sessions, mood, or other wellness metrics.
2. How We Use Your Information
We may use the information collected for the following purposes:

To personalize your experience and deliver tailored meditation content.
To improve app functionality, performance, and user satisfaction.
To communicate updates, promotions, or other important information.
To analyze app usage trends and improve our services.
3. Sharing Your Information
We do not sell, trade, or rent your personal information to others. We may share information in the following situations:

With Service Providers: Trusted third-party providers who assist with app functionality (e.g., analytics, notifications).
For Legal Reasons: When required by law or to protect the rights, safety, and property of [Your Meditation App Name] and its users.
4. Data Security
We implement industry-standard security measures to protect your data. However, no method of transmission or storage is 100% secure, and we cannot guarantee absolute security.

5. Your Privacy Choices
You have the right to:

Access, modify, or delete your account information within the app.
Opt-out of receiving marketing communications by following the unsubscribe link in emails.
Restrict or limit the data you provide by adjusting your app preferences.
6. Third-Party Links
Our app may contain links to third-party websites or services. We are not responsible for the privacy practices or content of these external sites.

7. Children's Privacy
Our app is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13.

8. Changes to This Privacy Policy
We may update this policy periodically. The updated version will be indicated by the "Last Updated" date at the top of this page. Continued use of the app signifies your acceptance of the updated policy.

9. Contact Us
If you have any questions or concerns about this Privacy Policy, please contact us at:
Email: SpearheadSolutionssolutions.com
Address: 23/13 kamarajar street,coimbatore`,
                  privacyPolicy: 'politique de confidentialité',
                  support: 'Accompagnement et soutien',
                  supportContent: `1. Foire aux questions (FAQ) :
Avant de nous contacter, consultez notre Centre d'aide ou la section FAQ de l'application pour obtenir des réponses rapides aux questions courantes, notamment :

Comment réinitialiser votre mot de passe ?
Résolution des problèmes de performances de l'application ?
Informations d'abonnement et de paiement.
2. Service client :
Pour une assistance personnalisée, contactez notre équipe d'assistance via les canaux suivants :

E-mail : SpearheadSolutionssolutions.com
Téléphone : 9677806554
Chat en direct : Accessible directement dans l'application, dans la section « Assistance ».
3. Commentaires et suggestions :
Vos commentaires nous aident à améliorer notre application et nos services. Utilisez l'option « Commentaires » dans les paramètres de l'application pour partager vos idées, suggestions ou signaler des problèmes.

4. Assistance technique :
Si vous rencontrez des difficultés techniques, assurez-vous que :

Vous utilisez la dernière version de l'application ;
Votre appareil répond à la configuration minimale requise ;
Vous disposez d'une connexion Internet stable.
Pour plus d'informations sur le dépannage, contactez notre équipe technique via la section Assistance de l'application. Veuillez fournir une description détaillée du problème, accompagnée de captures d'écran si possible.

5. Délai de réponse :
Nous nous efforçons de répondre à toutes les demandes dans un délai de 24 à 48 heures. Cependant, les délais de réponse peuvent varier pendant les week-ends et les jours fériés.`,
                  chooseAnOption: 'Choisissez une option',
                  takePhoto: 'Prendre une photo',
                  chooseFromGallery: 'Choisissez dans la galerie',
                  cancel: 'Annuler',
                  letsStart: `Commençons`,
                  emailAndPasswordMismatch: `Non ! Cette combinaison ne fonctionne pas. L'adresse e-mail et le mot de passe ne correspondent pas.`,
                  pleaseCheckYourInternetConnection: 'Veuillez vérifier votre connexion Internet',
                  serverNotReachable: 'Serveur inaccessible. Veuillez réessayer ultérieurement.',
                  pleaseContactAdmin: `Veuillez contacter l'administrateur`,
                  UserDetailsMismatch: 'Incohérence des informations utilisateur',
                  OtpVerifiedSucesfully: 'OTP vérifié avec succès',
                  OtpVerificationError: 'Erreur de vérification OTP',
                  OtpSendError: `Erreur d'envoi OTP`,
                  ResetPasswordError: 'Erreur de réinitialisation du mot de passe',
                  signInError: 'Erreur de Connexion au Compte',
                  singInInProgress: 'Connexion en cours...',
                  signInCanceled: 'Connexion annulée',
                  youHaveNoAccountPleaseRegister: `Vous n'avez pas de compte Beam, veuillez vous inscrire`,
                  WelcomeDetailsFetchSuccessfully: `Bienvenue dans l'application Beam`,
                  RecommededQuestionsDataFetchSuccessfully: 'Questions recommandées : Récupération de données réussie',
                  dataFetchError: 'Erreur de récupération des données',
                  recommendedAnswerStoreSuccessfully: 'Stockage des réponses utilisateur réussi',
                  userPreferenceUpdateError: 'Erreur lors de la mise à jour des préférences utilisateur',
                  signInWithGoodle: 'Connectez-vous avec Google',
                  iAgreeToThe: `'J'accepte le`,
                  errorRemoveDataFromAsyncStorage: 'Erreur lors de la suppression des données du stockage asynchrone',
                  loginFailed: `Oups ! Aucun compte associé à cette adresse e-mail n'a été trouvé. Prêt à nous rejoindre ? Inscrivez-vous !`,
                  invalidGmail: 'Identifiant de messagerie invalide',
                  emailRequired: 'Adresse e-mail obligatoire',
                  MobileNumbercharacterslength: 'Le numéro de mobile doit comporter entre 10 et 15 caractères',
                  MobileNumberIsRequired: 'Le numéro de mobile est obligatoire',
                  usernameIsTooLong: 'Le nom d\'utilisateur est trop long',
                  usernameIsEmpty: 'Le nom d\'utilisateur est obligatoire',
                  firstnameIsTooLong: 'Le prénom est trop long',
                  lastnameIsTooLong: 'Le nom de famille est trop long',
                  passwordIsTooLong: 'Le mot de passe est trop long',
                  passwordIdMandatory: 'Le mot de passe est obligatoire',
                  confirmpasswordIsTooLong: 'Le mot de passe de confirmation est trop long',
                  confirmpasswordIdMandatory: 'La confirmation du mot de passe est obligatoire',
                  emailIdIsTooLong: 'L\'adresse e-mail est trop longue',
                  pleaseFillThePasscode: 'Veuillez remplir le code d\'accès',
                  invalidPasscode: 'Code d\'accès invalide',
                  PleaseFillInAllMandatoryFields: 'Veuillez remplir tous les champs obligatoires',
                  PasswordIncorrect: 'Mot de passe incorrect',
                  AccountLockedDueTOTooManyFailedLoginAttempts: 'Compte bloqué en raison de trop nombreuses tentatives de connexion échouées',
                  recentlyUsed: 'Récemment utilisé :',
                  popularChoice: 'Choix populaire :',
                  hello: 'Bonjour',
                  welcomeTOBeam: 'Bienvenue sur Beam,',
                  howCanWeBrightenYourDay: '! Comment pouvons-nous égayer votre journée ?',
                  todaysFocus: "L'accent du jour",
                  yourSubscriptionWillEndSoon: 'Votre abonnement se terminera bientôt. Veuillez renouveler votre abonnement.',
                  skipForNow: 'Passer pour le moment',
                  subscribe: 'S’abonner',
                  howAreYouFeeling: 'Comment vous sentez-vous ?',
                  tired: 'Fatigué',
                  stress: 'Stress',
                  breathe: 'Respirer',
                  sleep: 'Dormir',
                  category: 'Catégorie',
                  subCategory: 'Sous-catégorie',
                  title: 'Titre',
                  narrator: 'Narrateur',
                  author: 'Auteur',
                  loading: 'Chargement',
                  favorite: 'Favoris',
                  profile: 'Profil',
                  settings: 'Paramètres',
                  notification: 'Notification',
                  logout: 'Déconnexion',
                  language: 'Langue',
                  timer: 'Minuteur',
                  changePassword: 'Changer le mot de passe',
                  episodeNO: 'Épisode n° :',
                  stressReleifActivity: 'Activité de réduction du stress •',
                  freeSubscriptionIsComplete: 'Abonnement gratuit terminé. Abonnez-vous pour des programmes exclusifs.',
                  video: 'Vidéo',
                  audio: 'Audio',
                  week: 'Semaine',
                  month: 'Mois',
                  total: 'Total',
                  joinDate: 'Date d\'adhésion : ',
                  planStatus: 'Statut du plan : ',
                  activity: 'Activité',
                  age: 'Âge',
                  subscription: 'Abonnement',
                  chooseOption: 'Choisir une option',
                  sunday: 'Dimanche',
                  monday: 'Lundi',
                  tuesday: 'Mardi',
                  wednesday: 'Mercredi',
                  thursday: 'Jeudi',
                  friday: 'Vendredi',
                  saturday: 'Samedi',
                  noAccountFound: 'Aucun compte trouvé',
                  looksLikeyourenewhereWanttocreateanaccount: 'On dirait que vous êtes nouveau ici. Voulez-vous créer un compte ?',
                  more: 'Plus',
                  evenTheClockNeedsGoalPicktimeBuddy: 'Even the clock needs a goal. Pick a time, buddy!',
                  start: 'Start',
                  stop: 'Stop',
                  feedback: 'Feedback',
                  rate: 'Rate',
                  remarks: 'Remarks',
                  submit: 'Submit',
                  yourFeedbackIncompletePleaseRateExperienceLeaveCommentRemarkField: 'Your feedback is incomplete! Please rate your experience and leave a comment in the remarks field.',
                  "remainders": "Rappels",
                  "autoPlayMode": "Mode de lecture automatique :",
                  "audioOnlyMode": "Mode audio uniquement :",
                  "darkMode": "Mode sombre :",
                  "on": "ACTIVÉ",
                  "off": "DÉSACTIVÉ",
                  "time": "Heure",
                  "programme": "Programme",
                  "reminders": "Rappels",
                  "active": "Actif",
                  "reminderType": "Type de rappel",
                  "Time": "Heure",
                  "true": "Vrai",
                  "false": "Faux"
            }
      },

      es: {
            translation: {
                  welcome: "Bienvenido",
                  changeLanguage: "Cambiar idioma",
                  stepIntoTheWorldOfBeam: "¡Entra en el mundo de Beam!",
                  loginToYourAccount: "Inicia Sesión en tu Cuenta",
                  mobileNumber: "número de Móvil",
                  password: "Contraseña",
                  login: "Iniciar sesión",
                  forgotPassword: "¿Olvidaste tu contraseña?",
                  clickHere: "Haz Clic aquí",
                  newUser: "Nuevo usuario",
                  signUp: "Registrarse",
                  byContinuing: "Al continuar, aceptas de Beam's. ",
                  termsAndConditions: "Términos y condiciones",
                  and: " y ",
                  privacyPolicy: "política de privacidad",
                  preferredlang: "Elija su idioma preferido para continuar...",
                  yourBeamAdventureBeginsHere: "Tu aventura Beam comienza aquí",
                  createYourBeamAccount: "Crea tu Cuenta Beam",
                  emailId: "Identificación de correo electrónico",
                  firstName: "Nombre de pila",
                  lastName: "Apellido",
                  registerNow: "¡Regístrate ahora!",
                  alreadyHaveAnAccount: "¿Ya tienes una Cuenta?",
                  recoverYourAccount: "Recupera tu cuenta",
                  enterVerificationCode: "Ingresa el código de verificación",
                  receiveVerificationCode: "Ingresa tu correo electrónico para recibir un código de verificación",
                  enterCode: "Ingresa código",
                  validateCode: "Validar código",
                  getCode: "Obtener código",
                  backToLogin: "Volver al inicio de sesión",
                  setNewPassword: "Establece tu nueva contraseña",
                  createNewPassword: "Crea una contraseña segura para proteger tu cuenta",
                  newPassword: "Nueva contraseña",
                  confirmNewPassword: "Confirma la nueva contraseña",
                  resetPassword: "Restablecer contraseña",
                  verificationCodeSent: "Código de verificación enviado al correo electrónico",
                  passwordUpdated: "¡Listo! Tu contraseña ha sido actualizada.",
                  passwordNotMatch: "¡Las contraseñas no coinciden!",
                  loginSuccess: "Inicio de sesión exitoso",
                  beamJourneyBegins: "¡Hurra! Tu viaje con Beam comienza ahora.",
                  accountRegCompleted: "Registro de cuenta completado.",
                  errorRetrievingData: "Error al recuperar los datos",
                  errorStoringData: "Error al almacenar los datos",
                  forbiddenChars: "¡No se permiten caracteres prohibidos!",
                  passwordRegex1: "Nota: La contraseña debe tener un mínimo de 8 caracteres, 1 de ellos en mayúscula, ",
                  passwordRegex2: "1 minúscula, 1 dígito y 1 carácter especial",
                  dob: "Fecha de nacimiento",
                  userName: "Nombre de usuario",
                  registerationSuccessfully: "Respira hondo… ¡Ya estás dentro! Bienvenido a Haz.",
                  mobileNumberAlreadyExist: "¿Déjà vu? Este número de móvil ya está registrado. ¡Intenta iniciar sesión!",
                  emailIdAlreadyExist: "¿Déjà vu? Este correo electrónico ya está registrado. ¡Intenta iniciar sesión!",
                  userNameAlreadyExist: "Este nombre de usuario ya está volando alto con otra persona. ¡Prueba con otro nombre!",
                  pleaseFillEmailIdAndPassword: 'Por favor, rellene su correo electrónico y contraseña',
                  termsAndCondition: `Términos y condiciones`,

                  termsAndConditionContent: `
¡Bienvenido a Beam App! Estos Términos y Condiciones regulan su acceso y uso de nuestra aplicación, servicios y contenido (colectivamente, los "Servicios"). Al usar los Servicios, usted acepta estos Términos. Si no está de acuerdo, por favor absténgase de usar los Servicios.

1. Aceptación de los Términos

Al acceder o usar Beam App, confirma que tiene al menos 18 años o que cuenta con el permiso de un padre o tutor para usar la aplicación. También acepta cumplir con estos Términos y todas las leyes y regulaciones aplicables.

2. Descargo de Responsabilidad sobre la Salud

Los Servicios están destinados a promover la relajación, la atención plena y el bienestar general. Sin embargo, no son un sustituto del consejo médico profesional, diagnóstico o tratamiento. Siempre consulte a un profesional de la salud calificado antes de comenzar cualquier nuevo programa de ejercicio, meditación o bienestar.

Si experimenta alguna molestia, mareo o problema de salud mientras usa la aplicación, suspenda su uso y consulte a un profesional de la salud.

3. Cuentas de Usuario

Es posible que se le solicite crear una cuenta para acceder a ciertas funciones de la aplicación.

Usted es responsable de mantener la confidencialidad de las credenciales de su cuenta y de todas las actividades que ocurran bajo su cuenta.

Acepta proporcionar información precisa, completa y actualizada al crear una cuenta.

4. Suscripción y Pagos

Ciertas funciones de la aplicación pueden requerir una suscripción. Las tarifas de suscripción se divulgarán antes de la compra.

Los pagos se procesan a través de plataformas de terceros, y usted acepta cumplir con sus términos y condiciones.

Las suscripciones pueden renovarse automáticamente a menos que se cancelen conforme a la política de cancelación detallada en la configuración de su suscripción.

5. Conducta Prohibida

Usted acepta no:

Usar los Servicios para fines ilegales o fraudulentos.

Subir, publicar o compartir cualquier contenido que sea ofensivo, difamatorio o que infrinja los derechos de otros.

Interferir con el funcionamiento de los Servicios o intentar obtener acceso no autorizado a nuestros sistemas.

6. Propiedad Intelectual

Todo el contenido, características y funcionalidades proporcionadas a través de la aplicación, incluyendo textos, gráficos, logotipos y software, son propiedad de [Nombre de su empresa] o sus licenciantes y están protegidos por leyes de derechos de autor, marcas registradas y otras leyes de propiedad intelectual.

No puede reproducir, distribuir ni usar el contenido para fines comerciales sin nuestro permiso explícito.

7. Enlaces y Servicios de Terceros

La aplicación puede incluir enlaces a sitios web o servicios de terceros. No respaldamos ni asumimos responsabilidad por ningún contenido, producto o servicio de terceros. Use los servicios de terceros bajo su propio riesgo.

8. Terminación

Nos reservamos el derecho de suspender o terminar su acceso a la aplicación a nuestra discreción, sin previo aviso, por cualquier incumplimiento de estos Términos u otra conducta considerada inapropiada.

9. Limitación de Responsabilidad

En la máxima medida permitida por la ley, SpearheadSolutionssolutions no será responsable por ningún daño que surja o esté relacionado con su uso o incapacidad para usar la aplicación.
`,
                  privacyPolicyContent: `
1. Información que Recopilamos
Podemos recopilar y procesar los siguientes tipos de información:

a. Información Personal:
Nombre, dirección de correo electrónico y cualquier otro dato que proporcione durante la creación de la cuenta o suscripción.

b. Información No Personal:
Datos de uso como interacciones con la app, funciones utilizadas y duración de la sesión.
Datos del dispositivo, incluyendo dirección IP, sistema operativo y tipo de navegador.

c. Datos de Salud y Bienestar (Opcional):
Información que ingrese para el seguimiento de sesiones de meditación, estado de ánimo u otras métricas de bienestar.

2. Cómo Usamos su Información
Podemos usar la información recopilada para los siguientes fines:

Personalizar su experiencia y ofrecer contenido de meditación adaptado.

Mejorar la funcionalidad, rendimiento y satisfacción del usuario de la app.

Comunicar actualizaciones, promociones u otra información importante.

Analizar tendencias de uso de la app y mejorar nuestros servicios.

3. Compartir su Información
No vendemos, intercambiamos ni alquilamos su información personal a terceros. Podemos compartir información en las siguientes situaciones:

Con proveedores de servicios: terceros confiables que ayudan con la funcionalidad de la app (por ejemplo, análisis, notificaciones).

Por razones legales: cuando sea requerido por ley o para proteger los derechos, seguridad y propiedad de [Nombre de su Aplicación de Meditación] y sus usuarios.

4. Seguridad de los Datos
Implementamos medidas de seguridad estándar en la industria para proteger sus datos. Sin embargo, ningún método de transmisión o almacenamiento es 100% seguro y no podemos garantizar seguridad absoluta.

5. Sus Opciones de Privacidad
Usted tiene el derecho a:

Acceder, modificar o eliminar la información de su cuenta dentro de la app.

Darse de baja de las comunicaciones de marketing siguiendo el enlace para cancelar suscripción en los correos electrónicos.

Restringir o limitar los datos que proporciona ajustando las preferencias de la app.

6. Enlaces de Terceros
Nuestra app puede contener enlaces a sitios web o servicios de terceros. No somos responsables de las prácticas de privacidad o contenido de estos sitios externos.

7. Privacidad de los Niños
Nuestra app no está dirigida a niños menores de 13 años. No recopilamos conscientemente información personal de niños menores de 13 años.

8. Cambios a esta Política de Privacidad
Podemos actualizar esta política periódicamente. La versión actualizada estará indicada por la fecha de “Última actualización” en la parte superior de esta página. El uso continuado de la app significa su aceptación de la política actualizada.

9. Contáctenos
Si tiene alguna pregunta o inquietud sobre esta Política de Privacidad, por favor contáctenos en:
Correo electrónico: SpearheadSolutionssolutions.com
Dirección: 23/13 calle Kamarajar, Coimbatore`,
                  privacyPolicy: 'política de privacidad',
                  support: 'Soporte y asistencia',
                  supportContent: `
1. Preguntas frecuentes (FAQ):
Antes de contactarnos, visite nuestro Centro de ayuda o la sección de preguntas frecuentes de la app para obtener respuestas rápidas a preguntas comunes, como:

Cómo restablecer su contraseña.
Solucionar problemas de rendimiento de la app.
Detalles de suscripción y pago.

2. Equipo de atención al cliente:
Para obtener asistencia personalizada, contacte con nuestro equipo de soporte a través de los siguientes canales:

Correo electrónico: SpearheadSolutionssolutions.com
Teléfono: 9677806554
Chat en vivo: Acceda directamente desde la app, en la sección "Soporte".

3. Comentarios y sugerencias:
Valoramos sus comentarios para ayudarnos a mejorar nuestra app y nuestros servicios. Utilice la opción "Comentarios" en la configuración de la app para compartir sus opiniones, sugerencias o informar problemas.

4. Soporte técnico:
Si experimenta dificultades técnicas, asegúrese de que:

Utilice la última versión de la app.

Su dispositivo cumple con los requisitos mínimos del sistema.
Disponga de una conexión a internet estable. Para obtener más información sobre la solución de problemas, contacte con nuestro equipo técnico a través de la sección de Soporte de la app. Proporcione una descripción detallada del problema, incluyendo capturas de pantalla si es posible.

5. Tiempo de respuesta:
Nuestro objetivo es responder a todas las consultas en un plazo de 24 a 48 horas. Sin embargo, los tiempos de respuesta pueden variar durante los fines de semana y festivos.`,
                  chooseAnOption: 'Elige una opción',
                  takePhoto: 'tomar foto',
                  chooseFromGallery: 'Elige de la galería',
                  cancel: 'Cancelar',
                  letsStart: `comencemos`,
                  emailAndPasswordMismatch: '¡No! Esa combinación no funciona. El correo electrónico y la contraseña no coinciden.',
                  pleaseCheckYourInternetConnection: 'Por favor, compruebe su conexión a Internet.',
                  serverNotReachable: 'Servidor no disponible. Inténtalo más tarde.',
                  pleaseContactAdmin: 'Por favor, póngase en contacto con la administradora',
                  UserDetailsMismatch: 'Los datos del usuario no coinciden',
                  OtpVerifiedSucesfully: 'OTP verificado con éxito',
                  OtpVerificationError: 'Error de verificación OTP',
                  OtpSendError: 'Error al enviar OTP',
                  ResetPasswordError: 'Error de restablecimiento de contraseña',
                  signInError: 'Error de inicio de sesión',
                  singInInProgress: 'Inicio de sesión en progreso...',
                  signInCanceled: 'Inicio de sesión cancelado',
                  youHaveNoAccountPleaseRegister: 'No tienes una cuenta Beam, por favor regístrate.',
                  WelcomeDetailsFetchSuccessfully: 'Bienvenido a la aplicación Beam',
                  RecommededQuestionsDataFetchSuccessfully: 'Preguntas recomendadas para una recopilación de datos exitosa',
                  dataFetchError: 'Error de recuperación de datos',
                  recommendedAnswerStoreSuccessfully: 'La respuesta del usuario se almacenó correctamente',
                  userPreferenceUpdateError: 'Error de actualización de preferencias de usuario',
                  signInWithGoodle: 'Iniciar sesión con Google',
                  iAgreeToThe: 'estoy de acuerdo con',
                  errorRemoveDataFromAsyncStorage: 'Error al eliminar datos del almacenamiento asincrónico',
                  loginFailed: '¡Uy! No encontramos ninguna cuenta con esa dirección de correo electrónico. ¿Listo para unirte? ¡Regístrate ahora!',
                  invalidGmail: 'Correo electrónico inválido',
                  emailRequired: 'El correo electrónico es obligatorio',
                  MobileNumbercharacterslength: 'El número de móvil debe tener entre 10 y 15 caracteres',
                  MobileNumberIsRequired: 'El número de móvil es obligatorio',
                  usernameIsTooLong: 'El nombre de usuario es demasiado largo',
                  usernameIsEmpty: 'El nombre de usuario es obligatorio',
                  firstnameIsTooLong: 'El nombre es demasiado largo',
                  lastnameIsTooLong: 'El apellido es demasiado largo',
                  passwordIsTooLong: 'La contraseña es demasiado larga',
                  passwordIdMandatory: 'La contraseña es obligatoria',
                  confirmpasswordIsTooLong: 'La confirmación de la contraseña es demasiado larga',
                  confirmpasswordIdMandatory: 'La confirmación de la contraseña es obligatoria',
                  emailIdIsTooLong: 'El correo electrónico es demasiado largo',
                  pleaseFillThePasscode: 'Por favor, ingrese el código de acceso',
                  invalidPasscode: 'Código de acceso inválido',
                  PleaseFillInAllMandatoryFields: 'Por favor, complete todos los campos obligatorios',
                  PasswordIncorrect: 'Contraseña incorrecta',
                  AccountLockedDueTOTooManyFailedLoginAttempts: 'Cuenta bloqueada debido a demasiados intentos fallidos de inicio de sesión',
                  recentlyUsed: 'Recientemente usado:',
                  popularChoice: 'Elección popular:',
                  hello: 'Hola',
                  welcomeTOBeam: 'Bienvenido a Beam,',
                  howCanWeBrightenYourDay: '! ¿Cómo podemos alegrar tu día?',
                  todaysFocus: 'El enfoque de hoy',
                  yourSubscriptionWillEndSoon: 'Tu suscripción terminará pronto. Por favor, renueva tu suscripción.',
                  skipForNow: 'Saltar por ahora',
                  subscribe: 'Suscribirse',
                  howAreYouFeeling: '¿Cómo te sientes?',
                  tired: 'Cansado',
                  stress: 'Estrés',
                  breathe: 'Respirar',
                  sleep: 'Dormir',
                  category: 'Categoría',
                  subCategory: 'Subcategoría',
                  title: 'Título',
                  narrator: 'Narrador',
                  author: 'Autor',
                  loading: 'Cargando',
                  favorite: 'Favorito',
                  profile: 'Perfil',
                  settings: 'Configuraciones',
                  notification: 'Notificación',
                  logout: 'Cerrar sesión',
                  language: 'Idioma',
                  timer: 'Temporizador',
                  changePassword: 'Cambiar contraseña',
                  episodeNO: 'Episodio No: ',
                  stressReleifActivity: 'Actividad de alivio de estrés •',
                  freeSubscriptionIsComplete: 'La suscripción gratuita ha finalizado. Suscríbete para programas exclusivos.',
                  video: 'Video',
                  audio: 'Audio',
                  week: 'Semana',
                  month: 'Mes',
                  total: 'Total',
                  joinDate: 'Fecha de incorporación: ',
                  planStatus: 'Estado del plan: ',
                  activity: 'Actividad',
                  age: 'Edad',
                  subscription: 'Suscripción',
                  chooseOption: 'Elegir opción',
                  sunday: 'Domingo',
                  monday: 'Lunes',
                  tuesday: 'Martes',
                  wednesday: 'Miércoles',
                  thursday: 'Jueves',
                  friday: 'Viernes',
                  saturday: 'Sábado',
                  noAccountFound: 'No se encontró ninguna cuenta',
                  looksLikeyourenewhereWanttocreateanaccount: 'Parece que eres nuevo aquí. ¿Quieres crear una cuenta?',
                  more: 'Más',
                  start: 'Iniciar',
                  stop: 'Detener',
                  feedback: 'Comentarios',
                  rate: 'Calificar',
                  remarks: 'Observaciones',
                  submit: 'Enviar',
                  yourFeedbackIncompletePleaseRateExperienceLeaveCommentRemarkField: '¡Tu retroalimentación está incompleta! Por favor, califica tu experiencia y deja un comentario en el campo de observaciones.',
                  "remainders": "Recordatorios",
                  "autoPlayMode": "Modo de reproducción automática:",
                  "audioOnlyMode": "Solo audio:",
                  "darkMode": "Modo oscuro:",
                  "on": "ENCENDIDO",
                  "off": "APAGADO",
                  "time": "Hora",
                  "programme": "Programa",
                  "reminders": "Recordatorios",
                  "active": "Activo",
                  "reminderType": "Tipo de recordatorio",
                  "Time": "Hora",
                  "true": "Verdadero",
                  "false": "Falso",
            }
      },

      ja: {
            translation: {
                  welcome: "いらっしゃいませ",
                  changeLanguage: "言語を変更",
                  stepIntoTheWorldOfBeam: "Beam の世界に足を踏み入れましょう!",
                  loginToYourAccount: "アカウントにログイン",
                  mobileNumber: "携帯電話番号",
                  password: "パスワード",
                  login: "ログイン",
                  forgotPassword: "パスワードを忘れた場合?",
                  clickHere: "ここをクリック",
                  newUser: "新規ユーザー",
                  signUp: "サインアップ",
                  byContinuing: "続行することで、Beam のに同意したことになります ",
                  termsAndConditions: "利用規約",
                  and: " そして ",
                  privacyPolicy: "プライバシーポリシー",
                  preferredlang: "続行するには、希望する言語を選択します...",
                  yourBeamAdventureBeginsHere: "Beam の冒険はここから始まります",
                  createYourBeamAccount: "Beamアカウントを作成",
                  emailId: "メール ID",
                  firstName: "名前",
                  lastName: "苗字",
                  registerNow: "今すぐ登録",
                  alreadyHaveAnAccount: "すでにアカウントをお持ちですか?",
                  recoverYourAccount: "アカウントを回復",
                  enterVerificationCode: "確認コードを入力してください",
                  receiveVerificationCode: "確認コードを受け取るにはメール アドレスを入力してください",
                  enterCode: "コードを入力してください",
                  validateCode: "コードを検証",
                  getCode: "コードを取得",
                  backToLogin: "ログイン画面に戻る",
                  setNewPassword: "新しいパスワードを設定",
                  createNewPassword: "新しいパスワードを作成",
                  newPassword: "新しいパスワード",
                  confirmNewPassword: "新しいパスワードを確認",
                  resetPassword: "パスワードをリセット",
                  verificationCodeSent: "確認コードをメールで送信しました",
                  passwordUpdated: "完了です。パスワードが更新されました。",
                  passwordNotMatch: "パスワードが一致しません。",
                  loginSuccess: "ログインに成功しました!",
                  beamJourneyBegins: "やったー!Beam の旅が今始まります。",
                  accountRegCompleted: "アカウント登録が完了しました。",
                  errorRetrievingData: "データの取得中にエラーが発生しました",
                  errorStoringData: "データの保存中にエラーが発生しました",
                  forbiddenChars: "禁止文字は使用できません。",
                  passwordRegex1: "注: パスワードは 8 文字以上、大文字 1 文字を含む必要があります、 ",
                  passwordRegex2: "1 つの小文字、1 つの数字および 1 つの特殊文字",
                  dob: '生年月日',
                  userName: 'ユーザー名',
                  registerationSuccessfully: '深呼吸してください…準備完了です!ビームへようこそ。',
                  mobileNumberAlreadyExist: 'デジャブ?この携帯電話番号はすでに登録されています。ログインしてみてください！',
                  emailIdAlreadyExist: 'デジャブ？このEメールはすでに登録されています。ログインしてみてください！',
                  userNameAlreadyExist: 'このユーザー名はすでに他のユーザーによって話題になっています。別の名前を試してください。',
                  pleaseFillEmailIdAndPassword: 'メールアドレスとパスワードを入力してください',
                  termsAndCondition: `利用規約`,

                  termsAndConditionContent: `
Beam Appへようこそ！
これらの利用規約（以下、「規約」といいます）は、アプリケーション、サービス、およびコンテンツ（以下、総称して「サービス」といいます）へのアクセスおよび使用を管理します。サービスを使用することにより、これらの規約に同意したものとみなされます。同意しない場合は、サービスの使用をお控えください。

1. 規約の受諾
Beam Appにアクセスまたは使用することにより、18歳以上であること、または親または保護者の許可を得てアプリを使用していることを確認します。また、これらの規約およびすべての適用法および規則を遵守することに同意します。

2. 健康に関する免責事項
サービスは、リラクゼーション、マインドフルネス、および一般的な健康促進を目的としています。ただし、専門的な医療アドバイス、診断、または治療の代替にはなりません。新しい運動、瞑想、またはウェルネスプログラムを開始する前に、必ず資格のある医療提供者に相談してください。

アプリの使用中に不快感、めまい、または健康上の問題を感じた場合は、使用を中止し、医療専門家に相談してください。

3. ユーザーアカウント
アプリの特定の機能にアクセスするには、アカウントを作成する必要がある場合があります。

アカウントの資格情報を機密として保持し、アカウントで発生するすべての活動に対して責任を負います。

アカウントを作成する際、正確で完全かつ最新の情報を提供することに同意します。

4. サブスクリプションと支払い
アプリの特定の機能にはサブスクリプションが必要になる場合があります。サブスクリプション料金は購入前に開示されます。

支払いは第三者プラットフォームを通じて処理され、その利用規約に従うことに同意します。

サブスクリプションは、サブスクリプション設定で詳細に説明されているキャンセルポリシーに従ってキャンセルされない限り、自動的に更新される場合があります。

5. 禁止行為
以下の行為を行わないことに同意します：

サービスを違法または詐欺的な目的で使用すること。

他人を冒涜、中傷、または権利を侵害するコンテンツをアップロード、投稿、共有すること。

サービスの運営を妨害したり、当社のシステムへの不正アクセスを試みること。

6. 知的財産
アプリを通じて提供されるすべてのコンテンツ、機能、および機能（テキスト、グラフィックス、ロゴ、ソフトウェアを含む）は、[貴社名]またはそのライセンサーが所有し、著作権、商標、およびその他の知的財産法によって保護されています。

当社の明示的な許可なく、コンテンツを商業目的で複製、配布、使用することはできません。

7. 第三者リンクおよびサービス
アプリには第三者のウェブサイトやサービスへのリンクが含まれる場合があります。当社は、第三者のコンテンツ、製品、またはサービスを保証せず、それに対する責任を負いません。第三者のサービスを使用する際は自己責任で行ってください。

8. 利用終了
これらの規約の違反または不適切と判断された行為に対して、通知なしにアプリへのアクセスを一時停止または終了する権利を留保します。

9. 責任の制限
法律で認められる最大限の範囲で、SpearheadSolutionssolutionsは、アプリの使用または使用できないことに関連して生じる損害について一切の責任を負いません。
`,
                  privacyPolicyContent: `
1. 収集する情報
以下の種類の情報を収集および処理する場合があります：

a. 個人情報:
名前、メールアドレス、アカウント作成やサブスクリプション中に提供されたその他の詳細。

b. 非個人情報:

アプリの使用データ（アプリの操作、使用された機能、セッションの期間など）。

デバイスデータ（IPアドレス、オペレーティングシステム、ブラウザタイプを含む）。

c. 健康およびウェルネスデータ（任意）:

瞑想セッション、気分、またはその他のウェルネスメトリクスを追跡するために入力された情報。

2. 情報の使用方法
収集した情報は以下の目的で使用する場合があります：

あなたの体験をパーソナライズし、カスタマイズされた瞑想コンテンツを提供するため。

アプリの機能、パフォーマンス、ユーザー満足度を向上させるため。

更新情報、プロモーション、その他の重要な情報を通知するため。

アプリの使用傾向を分析し、サービスを改善するため。

3. 情報の共有
個人情報を第三者に販売、取引、または貸与することはありません。ただし、以下の場合に情報を共有することがあります：

サービスプロバイダーと：アプリの機能をサポートする信頼できる第三者（例：分析、通知）。

法的理由で：法律で義務付けられた場合、または[アプリ名]およびそのユーザーの権利、安全、財産を保護するため。

4. データのセキュリティ
業界標準のセキュリティ対策を実施してデータを保護しています。ただし、送信または保存の方法が100%安全であるとは限らないため、絶対的な安全性を保証することはできません。

5. プライバシーの選択肢
以下の権利があります：

アプリ内でアカウント情報にアクセス、変更、または削除する。

メール内の「購読解除」リンクを使用して、マーケティング通信をオプトアウトする。

アプリの設定を調整することで、提供するデータを制限または制御する。

6. 第三者リンク
アプリには第三者のウェブサイトやサービスへのリンクが含まれる場合があります。これらの外部サイトのプライバシー慣行やコンテンツについては責任を負いません。

7. 子どものプライバシー
アプリは13歳未満の子どもを対象としていません。13歳未満の子どもから故意に個人情報を収集することはありません。

8. プライバシーポリシーの変更
このポリシーを定期的に更新することがあります。更新版は、このページの「最終更新日」によって示されます。アプリの継続的な使用は、更新されたポリシーへの同意を意味します。

9. お問い合わせ
このプライバシーポリシーに関する質問や懸念がある場合は、以下までご連絡ください：
メール：SpearheadSolutionssolutions.com
住所：23/13 カマラジャール通り、コインバトール`,
                  privacyPolicy: 'プライバシーポリシー',
                  support: 'サポートと援助',
                  supportContent: `
1. よくある質問（FAQ）：
お問い合わせの前に、アプリ内のヘルプセンターまたはFAQセクションをご覧ください。以下のような一般的な質問に対する迅速な回答を見つけることができます：

パスワードをリセットする方法。

アプリのパフォーマンス問題のトラブルシューティング。

サブスクリプションおよび支払いに関する詳細。

2. カスタマーサポートチーム：
個別のサポートが必要な場合は、以下の方法でサポートチームにお問い合わせください：

メール：SpearheadSolutionssolutions.com

電話：9677806554

ライブチャット：アプリ内の「サポート」セクションから直接アクセス可能。

3. フィードバックと提案：
アプリおよびサービスの改善に役立てるため、フィードバックをお寄せください。アプリの設定内の「フィードバック」オプションを使用して、意見や提案、問題を報告してください。

4. 技術サポート：
技術的な問題が発生した場合は、以下を確認してください：

最新バージョンのアプリを使用していること。

デバイスが最小システム要件を満たしていること。

安定したインターネット接続があること。

さらなるトラブルシューティングが必要な場合は、アプリの「サポート」セクションから技術チームにお問い合わせください。問題の詳細な説明と可能であればスクリーンショットを提供してください。

5. 返信時間：
お問い合わせには24～48時間以内に返信するよう努めています。ただし、週末や祝日の場合、返信時間が異なることがあります。`,
                  chooseAnOption: 'オプションを選択してください',
                  takePhoto: '写真を撮る',
                  chooseFromGallery: 'ギャラリーから選択',
                  cancel: 'キャンセル',
                  letsStart: `始めましょう`,
                  emailAndPasswordMismatch: 'いいえ！その組み合わせは使えません。メールアドレスとパスワードが一致しません。',
                  pleaseCheckYourInternetConnection: 'インターネット接続を確認してください',
                  serverNotReachable: 'サーバーに接続できません。しばらくしてからもう一度お試しください。',
                  pleaseContactAdmin: '管理者に連絡してください',
                  UserDetailsMismatch: 'ユーザーの詳細が一致しません',
                  OtpVerifiedSucesfully: 'OTP が正常に検証されました',
                  OtpVerificationError: 'OTP検証エラー',
                  OtpSendError: 'OTP送信エラー',
                  ResetPasswordError: 'パスワードリセットエラー',
                  signInError: 'サインインエラー',
                  singInInProgress: 'サインイン中...',
                  signInCanceled: 'サインインがキャンセルされました',
                  youHaveNoAccountPleaseRegister: 'Beamにアカウントがありません。登録してください。',
                  WelcomeDetailsFetchSuccessfully: 'Beamアプリへようこそ',
                  RecommededQuestionsDataFetchSuccessfully: '提案された質問データが正常に取得されました',
                  dataFetchError: 'データ取得エラー',
                  recommendedAnswerStoreSuccessfully: '回答は正常に保存されました',
                  userPreferenceUpdateError: 'ユーザー設定更新エラー',
                  signInWithGoodle: 'Googleでサインイン',
                  iAgreeToThe: '同意します',
                  errorRemoveDataFromAsyncStorage: '非同期ストレージデータ削除エラー',
                  loginFailed: '申し訳ございません。ご指定のメールアドレスに該当するアカウントは見つかりませんでした。参加をご希望ですか？今すぐ登録してください！',
                  invalidGmail: '無効なメールアドレス',
                  emailRequired: 'メールアドレスは必須です',
                  MobileNumbercharacterslength: '携帯番号は10〜15文字でなければなりません',
                  MobileNumberIsRequired: '携帯番号は必須です',
                  usernameIsTooLong: 'ユーザー名が長すぎます',
                  usernameIsEmpty: 'ユーザー名は必須です',
                  firstnameIsTooLong: '名前が長すぎます',
                  lastnameIsTooLong: '苗字が長すぎます',
                  passwordIsTooLong: 'パスワードが長すぎます',
                  passwordIdMandatory: 'パスワードは必須です',
                  confirmpasswordIsTooLong: '確認用パスワードが長すぎます',
                  confirmpasswordIdMandatory: '確認用パスワードは必須です',
                  emailIdIsTooLong: 'メールアドレスが長すぎます',
                  pleaseFillThePasscode: 'パスコードを入力してください',
                  invalidPasscode: '無効なパスコード',
                  PleaseFillInAllMandatoryFields: '必須項目をすべて入力してください',
                  PasswordIncorrect: 'パスワードが正しくありません',
                  AccountLockedDueTOTooManyFailedLoginAttempts: 'ログイン試行の失敗が多すぎたため、アカウントがロックされました',
                  recentlyUsed: '最近使用:',
                  popularChoice: '人気の選択:',
                  hello: 'こんにちは',
                  welcomeTOBeam: 'Beamへようこそ,',
                  howCanWeBrightenYourDay: '! 今日を明るくするお手伝いをしましょうか?',
                  todaysFocus: '今日のフォーカス',
                  yourSubscriptionWillEndSoon: 'サブスクリプションがまもなく終了します。再登録してください。',
                  skipForNow: '今はスキップ',
                  subscribe: 'サブスクライブ',
                  howAreYouFeeling: '気分はいかがですか?',
                  tired: '疲れた',
                  stress: 'ストレス',
                  breathe: '呼吸する',
                  sleep: '睡眠',
                  category: 'カテゴリー',
                  subCategory: 'サブカテゴリー',
                  title: 'タイトル',
                  narrator: 'ナレーター',
                  author: '著者',
                  loading: '読み込み中',
                  favorite: 'お気に入り',
                  profile: 'プロフィール',
                  settings: '設定',
                  notification: '通知',
                  logout: 'ログアウト',
                  language: '言語',
                  timer: 'タイマー',
                  changePassword: 'パスワードを変更',
                  episodeNO: 'エピソード番号: ',
                  stressReleifActivity: 'ストレス解消活動 •',
                  freeSubscriptionIsComplete: '無料サブスクリプションが完了しました。独占プログラムをサブスクライブしてください。',
                  video: 'ビデオ',
                  audio: 'オーディオ',
                  week: '週',
                  month: '月',
                  total: '合計',
                  joinDate: '参加日: ',
                  planStatus: 'プランステータス: ',
                  activity: '活動',
                  age: '年齢',
                  subscription: 'サブスクリプション',
                  chooseOption: 'オプションを選択',
                  sunday: '日曜日',
                  monday: '月曜日',
                  tuesday: '火曜日',
                  wednesday: '水曜日',
                  thursday: '木曜日',
                  friday: '金曜日',
                  saturday: '土曜日',
                  noAccountFound: 'アカウントが見つかりません',
                  looksLikeyourenewhereWanttocreateanaccount: '初めてのようですね。アカウントを作成しますか？',
                  more: 'もっと',
                  start: '開始',
                  stop: '停止',
                  feedback: 'フィードバック',
                  rate: '評価',
                  remarks: '備考',
                  submit: '送信',
                  yourFeedbackIncompletePleaseRateExperienceLeaveCommentRemarkField: 'フィードバックが不完全です！ 体験を評価し、備考欄にコメントを残してください。',
                  "remainders": "リマインダー",
                  "autoPlayMode": "自動再生モード：",
                  "audioOnlyMode": "音声のみモード：",
                  "darkMode": "ダークモード：",
                  "on": "オン",
                  "off": "オフ",
                  "time": "時間",
                  "programme": "プログラム",
                  "reminders": "リマインダー",
                  "active": "アクティブ",
                  "reminderType": "リマインダータイプ",
                  "Time": "時間",
                  "true": "真",
                  "false": "偽"
            }
      },

      de: {
            translation: {
                  welcome: "Willkommen",
                  changeLanguage: "Sprache ändern",
                  stepIntoTheWorldOfBeam: "Treten Sie ein in die Welt von Beam!",
                  loginToYourAccount: "Melden Sie sich bei Ihrem Konto an",
                  mobileNumber: "Handynummer",
                  password: "Passwort",
                  login: "Login",
                  forgotPassword: "Passwort vergessen?",
                  clickHere: "klicken Sie hier",
                  newUser: "Neuer Benutzer",
                  signUp: "Melden Sie sich an",
                  byContinuing: "Indem Sie fortfahren, stimmen Sie unseren Beam's zu ",
                  termsAndConditions: "Allgemeine Geschäftsbedingungen",
                  and: " Und ",
                  privacyPolicy: "Datenschutzrichtlinie",
                  preferredlang: "Wählen Sie Ihre bevorzugte Sprache, um fortzufahren ...",
                  yourBeamAdventureBeginsHere: "Ihr Beam-Abenteuer beginnt hier",
                  createYourBeamAccount: "Erstellen Sie Ihr Beam-Konto",
                  emailId: "E-Mail-ID",
                  firstName: "Vorname",
                  lastName: "Nachname",
                  registerNow: "Jetzt anmelden!",
                  alreadyHaveAnAccount: "Sie haben bereits ein Konto?",
                  recoverYourAccount: "Stellen Sie Ihr Konto wieder her",
                  enterVerificationCode: "Geben Sie den Bestätigungscode ein",
                  receiveVerificationCode: "Geben Sie Ihre E-Mail-Adresse ein, um einen Bestätigungscode zu erhalten",
                  enterCode: "Code eingeben",
                  validateCode: "Code validieren",
                  getCode: "Code abrufen",
                  backToLogin: "Zurück zum Anmelden",
                  setNewPassword: "Legen Sie Ihr neues Passwort fest",
                  createNewPassword: "Erstellen Sie ein sicheres Passwort, um Ihr Konto zu schützen",
                  newPassword: "Neues Passwort",
                  confirmNewPassword: "Bestätigen Sie das neue Passwort",
                  resetPassword: "Passwort zurücksetzen",
                  verificationCodeSent: "Bestätigungscode an E-Mail gesendet",
                  passwordUpdated: "Alles ist bereit! Ihr Passwort wurde aktualisiert.",
                  passwordNotMatch: "Passwörter stimmen nicht überein!",
                  loginSuccess: "Login erfolgreich!",
                  beamJourneyBegins: "Hurra! Ihre Beam-Reise beginnt jetzt.",
                  accountRegCompleted: "Kontoregistrierung abgeschlossen.",
                  errorRetrievingData: "Fehler beim Abrufen der Daten",
                  errorStoringData: "Fehler beim Speichern der Daten",
                  forbiddenChars: "Verbotene Zeichen sind nicht erlaubt!",
                  passwordRegex1: "Hinweis: Das Passwort sollte mindestens 8 Zeichen lang sein, davon 1 Großbuchstabe, ",
                  passwordRegex2: "1 Kleinbuchstabe, 1 Ziffer und 1 Sonderzeichen",
                  dob: 'Geburtsdatum',
                  userName: 'Benutzername',
                  registerationSuccessfully: 'Atmen Sie tief ein... Sie sind da! Willkommen bei Beam.',
                  mobileNumberAlreadyExist: 'Déjà-vu? Diese Handynummer ist bereits registriert. Versuchen Sie, sich einzuloggen!',
                  emailIdAlreadyExist: 'Déjà-vu? Diese E-Mail ist bereits registriert. Versuchen Sie, sich einzuloggen!',
                  userNameAlreadyExist: 'Dieser Benutzername ist bereits für eine andere Person erfolgreich. Versuchen Sie es mit einem anderen Namen!',
                  pleaseFillEmailIdAndPassword: 'Bitte geben Sie E-Mail und Passwort ein',
                  termsAndCondition: `Geschäftsbedingungen`,

                  termsAndConditionContent: `
Willkommen bei der Beam App!
Diese Allgemeinen Geschäftsbedingungen regeln Ihren Zugriff auf und die Nutzung unserer Anwendung, Dienstleistungen und Inhalte (zusammenfassend die „Dienste“). Durch die Nutzung der Dienste stimmen Sie diesen Bedingungen zu. Wenn Sie nicht einverstanden sind, verzichten Sie bitte auf die Nutzung der Dienste.

1. Annahme der Bedingungen
Durch den Zugriff auf oder die Nutzung der Beam App bestätigen Sie, dass Sie mindestens 18 Jahre alt sind oder die Erlaubnis eines Elternteils oder Erziehungsberechtigten haben, die App zu nutzen. Sie stimmen außerdem zu, diese Bedingungen sowie alle geltenden Gesetze und Vorschriften einzuhalten.

2. Haftungsausschluss für die Gesundheit
Die Dienste sollen Entspannung, Achtsamkeit und allgemeines Wohlbefinden fördern. Sie ersetzen jedoch keine professionelle medizinische Beratung, Diagnose oder Behandlung. Konsultieren Sie immer einen qualifizierten Gesundheitsdienstleister, bevor Sie mit einem neuen Trainings-, Meditations- oder Wellnessprogramm beginnen.

Wenn Sie während der Nutzung der App Unwohlsein, Schwindel oder gesundheitliche Probleme verspüren, stellen Sie die Nutzung ein und wenden Sie sich an einen Gesundheitsdienstleister.

3. Benutzerkonten
Sie müssen möglicherweise ein Konto erstellen, um auf bestimmte Funktionen der App zugreifen zu können.

Sie sind dafür verantwortlich, die Vertraulichkeit Ihrer Kontodaten zu wahren und für alle Aktivitäten, die unter Ihrem Konto stattfinden.

Sie erklären sich damit einverstanden, bei der Erstellung eines Kontos genaue, vollständige und aktuelle Informationen bereitzustellen.

4. Abonnements und Zahlungen

Bestimmte Funktionen der App erfordern möglicherweise ein Abonnement. Abonnementgebühren werden vor dem Kauf angegeben.

Zahlungen werden über Drittanbieter-Plattformen abgewickelt, und Sie stimmen zu, deren Geschäftsbedingungen einzuhalten.

Abonnements können automatisch verlängert werden, sofern sie nicht gemäß den in den Abonnementeinstellungen angegebenen Stornierungsrichtlinien gekündigt werden.

5. Verbotenes Verhalten
Sie erklären sich damit einverstanden, Folgendes zu unterlassen:

Die Dienste für illegale oder betrügerische Zwecke zu nutzen.

Inhalte hochzuladen, zu posten oder zu teilen, die beleidigend, verleumderisch oder die Rechte anderer verletzen.

Den Betrieb der Dienste zu stören oder unbefugten Zugriff auf unsere Systeme zu versuchen.

6. Geistiges Eigentum
Alle über die App bereitgestellten Inhalte, Funktionen und Funktionalitäten, einschließlich Texten, Grafiken, Logos und Software, sind Eigentum von [Ihr Firmenname] oder seinen Lizenzgebern und durch Urheberrechts-, Marken- und andere geistige Eigentumsgesetze geschützt.

Sie dürfen die Inhalte ohne unsere ausdrückliche Genehmigung weder reproduzieren, verbreiten noch für kommerzielle Zwecke nutzen.

7. Links und Dienste von Drittanbietern
Die App kann Links zu Websites oder Diensten Dritter enthalten. Wir übernehmen keine Verantwortung für Inhalte, Produkte oder Dienstleistungen Dritter. Die Nutzung von Diensten Dritter erfolgt auf eigenes Risiko.

8. Beendigung
Wir behalten uns das Recht vor, Ihren Zugriff auf die App nach eigenem Ermessen und ohne Vorankündigung auszusetzen oder zu beenden, wenn Sie gegen diese Bedingungen verstoßen oder sich anderweitig unangemessen verhalten.

9. Haftungsbeschränkung
Soweit gesetzlich zulässig, haftet SpearheadSolutionssolutions nicht für Schäden, die aus der Nutzung oder der Unfähigkeit zur Nutzung der App resultieren.
`,
                  privacyPolicyContent: `
1. Informationen, die wir sammeln
Wir können die folgenden Arten von Informationen sammeln und verarbeiten:

a. Persönliche Informationen:
Name, E-Mail-Adresse und alle anderen Angaben, die Sie bei der Kontoerstellung oder dem Abonnement bereitstellen.

b. Nicht-personenbezogene Informationen:

Nutzungsdaten wie App-Interaktionen, genutzte Funktionen und Sitzungsdauer.

Gerätedaten, einschließlich IP-Adresse, Betriebssystem und Browsertyp.

c. Gesundheits- und Wellnessdaten (optional):
Informationen, die Sie zur Verfolgung von Meditationssitzungen, Stimmung oder anderen Wellness-Metriken eingeben.

2. Wie wir Ihre Informationen verwenden
Wir können die gesammelten Informationen für die folgenden Zwecke verwenden:

Um Ihre Erfahrung zu personalisieren und maßgeschneiderte Meditationsinhalte bereitzustellen.

Um die Funktionalität, Leistung und Zufriedenheit der App zu verbessern.

Um Updates, Werbeaktionen oder andere wichtige Informationen zu kommunizieren.

Um Nutzungstrends der App zu analysieren und unsere Dienste zu verbessern.

3. Weitergabe Ihrer Informationen
Wir verkaufen, handeln oder vermieten Ihre persönlichen Informationen nicht an Dritte. Wir können Informationen in den folgenden Situationen teilen:

Mit Dienstleistern: Vertrauenswürdige Drittanbieter, die bei der App-Funktionalität helfen (z. B. Analysen, Benachrichtigungen).

Aus rechtlichen Gründen: Wenn dies gesetzlich vorgeschrieben ist oder um die Rechte, Sicherheit und das Eigentum von [Name Ihrer Meditations-App] und ihrer Nutzer zu schützen.

4. Datensicherheit
Wir setzen branchenübliche Sicherheitsmaßnahmen ein, um Ihre Daten zu schützen. Es gibt jedoch keine 100% sichere Methode der Übertragung oder Speicherung, und wir können keine absolute Sicherheit garantieren.

5. Ihre Datenschutzoptionen
Sie haben das Recht:

Auf Ihre Kontoinformationen in der App zuzugreifen, diese zu ändern oder zu löschen.

Den Empfang von Marketingkommunikation abzulehnen, indem Sie den Abmeldelink in E-Mails verwenden.

Die Bereitstellung von Daten einzuschränken, indem Sie Ihre App-Einstellungen anpassen.

6. Links von Drittanbietern
Unsere App kann Links zu Websites oder Diensten Dritter enthalten. Wir sind nicht verantwortlich für die Datenschutzpraktiken oder Inhalte dieser externen Seiten.

7. Datenschutz von Kindern
Unsere App ist nicht für Kinder unter 13 Jahren vorgesehen. Wir sammeln wissentlich keine persönlichen Informationen von Kindern unter 13 Jahren.

8. Änderungen an dieser Datenschutzerklärung
Wir können diese Richtlinie von Zeit zu Zeit aktualisieren. Die aktualisierte Version wird durch das Datum „Zuletzt aktualisiert“ oben auf dieser Seite angezeigt. Die weitere Nutzung der App bedeutet Ihre Zustimmung zur aktualisierten Richtlinie.

9. Kontaktieren Sie uns
Wenn Sie Fragen oder Bedenken zu dieser Datenschutzerklärung haben, kontaktieren Sie uns bitte unter:

E-Mail: SpearheadSolutionssolutions.com

Adresse: 23/13 Kamarajar Street, Coimbatore`,
                  privacyPolicy: 'Datenschutzrichtlinie',
                  support: 'Unterstützung und Hilfe',
                  supportContent: `
1. Häufig gestellte Fragen (FAQ):
Bevor Sie uns kontaktieren, besuchen Sie bitte unser Hilfe-Center oder den FAQ-Bereich in der App. Dort finden Sie schnelle Antworten auf häufig gestellte Fragen, darunter:

So setzen Sie Ihr Passwort zurück.

Beheben von Leistungsproblemen der App.

Abonnement- und Zahlungsdetails.
2. Kundensupport:
Für persönliche Unterstützung kontaktieren Sie unser Support-Team über folgende Kanäle:

E-Mail: SpearheadSolutionssolutions.com
Telefon: 9677806554
Live-Chat: Direkt in der App unter „Support“ verfügbar.
3. Feedback und Vorschläge:
Wir freuen uns über Ihr Feedback zur Verbesserung unserer App und unserer Dienste. Nutzen Sie die Option „Feedback“ in den App-Einstellungen, um uns Ihre Gedanken und Vorschläge mitzuteilen oder Probleme zu melden.

4. Technischer Support:
Stellen Sie bei technischen Problemen bitte sicher, dass:

Sie die neueste Version der App verwenden.

Ihr Gerät die Mindestsystemanforderungen erfüllt.
Sie über eine stabile Internetverbindung verfügen.
Für weitere Informationen zur Fehlerbehebung kontaktieren Sie unser technisches Team über den Support-Bereich der App. Bitte beschreiben Sie das Problem detailliert und fügen Sie nach Möglichkeit Screenshots bei.

5. Reaktionszeit:
Wir bemühen uns, alle Anfragen innerhalb von 24–48 Stunden zu beantworten. An Wochenenden und Feiertagen kann die Reaktionszeit jedoch abweichen.`,
                  chooseAnOption: 'Wählen Sie eine Option',
                  takePhoto: 'Machen Sie ein Foto',
                  chooseFromGallery: 'Wählen Sie „Aus Galerie“.',
                  cancel: 'Stornieren',
                  letsStart: `Lass uns anfangen`,
                  emailAndPasswordMismatch: 'Nein! Diese Kombination funktioniert nicht. Ihre E-Mail-ID und Ihr Passwort stimmen nicht überein.',
                  pleaseCheckYourInternetConnection: 'Bitte überprüfen Sie Ihre Internetverbindung',
                  serverNotReachable: 'Server nicht verfügbar. Bitte versuchen Sie es später erneut.',
                  pleaseContactAdmin: 'Bitte wenden Sie sich an den Administrator',
                  UserDetailsMismatch: 'Benutzerdetails stimmen nicht überein',
                  OtpVerifiedSucesfully: 'OTP erfolgreich verifiziert',
                  OtpVerificationError: 'OTP-Überprüfungsfehler',
                  OtpSendError: 'OTP-Sendefehler',
                  ResetPasswordError: 'Fehler beim Zurücksetzen des Passworts',
                  signInError: 'Anmeldefehler',
                  singInInProgress: 'Die Anmeldung läuft noch...',
                  signInCanceled: 'Anmeldung storniert',
                  youHaveNoAccountPleaseRegister: 'Sie haben kein Beam-Konto. Bitte registrieren Sie sich',
                  WelcomeDetailsFetchSuccessfully: 'Willkommen bei der Beam App',
                  RecommededQuestionsDataFetchSuccessfully: 'Empfohlene Fragen Daten erfolgreich abgerufen',
                  dataFetchError: 'Fehler beim Abrufen der Daten',
                  recommendedAnswerStoreSuccessfully: 'Benutzerantwort erfolgreich gespeichert',
                  userPreferenceUpdateError: 'Fehler beim Aktualisieren der Benutzereinstellungen',
                  signInWithGoodle: 'Melden Sie sich mit Google an',
                  iAgreeToThe: 'Ich stimme zu',
                  errorRemoveDataFromAsyncStorage: 'Fehler beim asynchronen Entfernen von Speicherdaten',
                  loginFailed: 'Hoppla! Wir konnten kein Konto mit dieser E-Mail-Adresse finden. Bereit, bei uns mitzumachen? Jetzt anmelden!',
                  invalidGmail: 'Ungültige E-Mail-Adresse',
                  emailRequired: 'E-Mail-Adresse ist erforderlich',
                  MobileNumbercharacterslength: 'Die Handynummer muss zwischen 10 und 15 Zeichen lang sein',
                  MobileNumberIsRequired: 'Handynummer ist erforderlich',
                  usernameIsTooLong: 'Benutzername ist zu lang',
                  usernameIsEmpty: 'Benutzername ist erforderlich',
                  firstnameIsTooLong: 'Vorname ist zu lang',
                  lastnameIsTooLong: 'Nachname ist zu lang',
                  passwordIsTooLong: 'Passwort ist zu lang',
                  passwordIdMandatory: 'Passwort ist erforderlich',
                  confirmpasswordIsTooLong: 'Bestätigungspasswort ist zu lang',
                  confirmpasswordIdMandatory: 'Bestätigungspasswort ist erforderlich',
                  emailIdIsTooLong: 'E-Mail-Adresse ist zu lang',
                  pleaseFillThePasscode: 'Bitte geben Sie den Zugangscode ein',
                  invalidPasscode: 'Ungültiger Zugangscode',
                  PleaseFillInAllMandatoryFields: 'Bitte füllen Sie alle Pflichtfelder aus',
                  PasswordIncorrect: 'Passwort ist falsch',
                  AccountLockedDueTOTooManyFailedLoginAttempts: 'Konto gesperrt aufgrund zu vieler fehlgeschlagener Anmeldeversuche',
                  recentlyUsed: 'Kürzlich verwendet:',
                  popularChoice: 'Beliebte Wahl:',
                  hello: 'Hallo',
                  welcomeTOBeam: 'Willkommen bei Beam,',
                  howCanWeBrightenYourDay: '! Wie können wir Ihren Tag erhellen?',
                  todaysFocus: 'Der heutige Fokus',
                  yourSubscriptionWillEndSoon: 'Ihr Abonnement endet bald. Bitte erneuern Sie Ihr Abonnement.',
                  skipForNow: 'Für jetzt überspringen',
                  subscribe: 'Abonnieren',
                  howAreYouFeeling: 'Wie fühlen Sie sich?',
                  tired: 'Müde',
                  stress: 'Stress',
                  breathe: 'Atmen',
                  sleep: 'Schlafen',
                  category: 'Kategorie',
                  subCategory: 'Unterkategorie',
                  title: 'Titel',
                  narrator: 'Erzähler',
                  author: 'Autor',
                  loading: 'Laden',
                  favorite: 'Favorit',
                  profile: 'Profil',
                  settings: 'Einstellungen',
                  notification: 'Benachrichtigung',
                  logout: 'Abmelden',
                  language: 'Sprache',
                  timer: 'Timer',
                  changePassword: 'Passwort ändern',
                  episodeNO: 'Folge Nr.: ',
                  stressReleifActivity: 'Stressabbau-Aktivität •',
                  freeSubscriptionIsComplete: 'Kostenloses Abonnement abgeschlossen. Abonnieren Sie exklusive Programme.',
                  video: 'Video',
                  audio: 'Audio',
                  week: 'Woche',
                  month: 'Monat',
                  total: 'Gesamt',
                  joinDate: 'Beitrittsdatum: ',
                  planStatus: 'Planstatus: ',
                  activity: 'Aktivität',
                  age: 'Alter',
                  subscription: 'Abonnement',
                  chooseOption: 'Option wählen',
                  sunday: 'Sonntag',
                  monday: 'Montag',
                  tuesday: 'Dienstag',
                  wednesday: 'Mittwoch',
                  thursday: 'Donnerstag',
                  friday: 'Freitag',
                  saturday: 'Samstag',
                  noAccountFound: 'Kein Konto gefunden',
                  looksLikeyourenewhereWanttocreateanaccount: 'Es sieht so aus, als wären Sie neu hier. Möchten Sie ein Konto erstellen?',
                  more: 'Mehr',
                  start: 'Start',
                  stop: 'Stopp',
                  feedback: 'Feedback',
                  rate: 'Bewerten',
                  remarks: 'Bemerkungen',
                  submit: 'Absenden',
                  yourFeedbackIncompletePleaseRateExperienceLeaveCommentRemarkField: 'Ihr Feedback ist unvollständig! Bitte bewerten Sie Ihre Erfahrung und hinterlassen Sie einen Kommentar im Bemerkungsfeld.',
                  "remainders": "Erinnerungen",
                  "autoPlayMode": "Automatischer Wiedergabemodus:",
                  "audioOnlyMode": "Nur-Audio-Modus:",
                  "darkMode": "Dunkelmodus:",
                  "on": "EIN",
                  "off": "AUS",
                  "time": "Zeit",
                  "programme": "Programm",
                  "reminders": "Erinnerungen",
                  "active": "Aktiv",
                  "reminderType": "Erinnerungstyp",
                  "Time": "Zeit",
                  "true": "Wahr",
                  "false": "Falsch"
            }
      },

      it: {
            translation: {
                  welcome: "Benvenuto",
                  changeLanguage: "Cambia lingua",
                  stepIntoTheWorldOfBeam: "Entra nel mondo di Beam!",
                  loginToYourAccount: "Accedi al tuo account",
                  mobileNumber: "Numero di cellulare",
                  password: "Password",
                  login: "Login",
                  forgotPassword: "Ha dimenticato la password?",
                  clickHere: "clicca qui",
                  newUser: "Nuovo utente",
                  signUp: "Iscrizione",
                  byContinuing: "Continuando accetti il nostro Beam's ",
                  termsAndConditions: "Termini e condizioni",
                  and: " E ",
                  privacyPolicy: "politica sulla riservatezza",
                  preferredlang: "Scegli la tua lingua preferita per continuare...",
                  yourBeamAdventureBeginsHere: "La tua avventura con Beam inizia qui",
                  createYourBeamAccount: "Crea il tuo account Beam",
                  emailId: "ID e-mail",
                  firstName: "Nome di battesimo",
                  lastName: "Cognome",
                  registerNow: "Registrati adesso!",
                  alreadyHaveAnAccount: "Hai già un account?",
                  recoverYourAccount: "Recupera il tuo account",
                  enterVerificationCode: "Inserisci il codice di verifica",
                  receiveVerificationCode: "Inserisci la tua email per ricevere un codice di verifica",
                  enterCode: "Inserisci il codice",
                  validateCode: "Convalida codice",
                  getCode: "Ottieni il codice",
                  backToLogin: "Torna all'accesso",
                  setNewPassword: "Imposta la tua nuova password",
                  createNewPassword: "Crea una password sicura per proteggere il tuo account",
                  newPassword: "Nuova parola d'ordine",
                  confirmNewPassword: "Conferma nuova password",
                  resetPassword: "Reimposta password",
                  verificationCodeSent: "Codice di verifica inviato via email",
                  passwordUpdated: "Tutto pronto! La tua password è stata aggiornata.",
                  passwordNotMatch: "Le password non corrispondono!",
                  loginSuccess: "Accesso riuscito!",
                  beamJourneyBegins: "Evviva! Il tuo viaggio con Beam inizia ora.",
                  accountRegCompleted: "Registrazione dell'account completata.",
                  errorRetrievingData: "Errore nel recupero dei dati",
                  errorStoringData: "Errore nella memorizzazione dei dati",
                  forbiddenChars: "I caratteri proibiti non sono ammessi!",
                  passwordRegex1: "Nota: la password deve contenere almeno 8 caratteri, di cui 1 maiuscolo, ",
                  passwordRegex2: "1 lettera minuscola, 1 cifra e 1 carattere speciale",
                  dob: 'Data di nascita',
                  userName: 'Nome utente',
                  registerationSuccessfully: 'Fai un respiro profondo... Sei arrivato! Benvenuto in Beam.',
                  mobileNumberAlreadyExist: 'Déjà vu?Questo numero di cellulare è già registrato. Prova ad accedere!',
                  emailIdAlreadyExist: 'Déjà vu? Questa email è già registrata. Prova ad accedere!',
                  userNameAlreadyExist: 'Questo nome utente sta già volando alto con qualcun altro. Prova un altro nome!',
                  pleaseFillEmailIdAndPassword: 'Inserisci e-mail e password',
                  termsAndCondition: `Termini e Condizioni`,

                  termsAndConditionContent: `
Benvenuto su Beam App! Questi Termini e Condizioni regolano il tuo accesso e utilizzo della nostra applicazione, dei servizi e dei contenuti (collettivamente, i "Servizi"). Utilizzando i Servizi, accetti questi Termini. Se non sei d'accordo, ti preghiamo di astenerti dall'utilizzare i Servizi.

Accettazione dei Termini

Accedendo o utilizzando Beam App, confermi di avere almeno 18 anni o di avere il permesso di un genitore o tutore per utilizzare l'app. Accetti inoltre di rispettare questi Termini e tutte le leggi e i regolamenti applicabili.

Dichiarazione di Non Responsabilità per la Salute

I Servizi sono destinati a promuovere il rilassamento, la consapevolezza e il benessere generale. Tuttavia, non sono un sostituto per consulenze mediche, diagnosi o trattamenti professionali. Consulta sempre un operatore sanitario qualificato prima di iniziare un nuovo programma di esercizi, meditazione o benessere.

Se riscontri disagio, vertigini o preoccupazioni per la salute durante l'utilizzo dell'app, interrompi l'uso e consulta un professionista sanitario.

Account Utente

Potresti dover creare un account per accedere a determinate funzionalità dell'app.

Sei responsabile di mantenere la riservatezza delle credenziali del tuo account e di tutte le attività che si verificano sotto il tuo account.

Accetti di fornire informazioni accurate, complete e aggiornate durante la creazione di un account.

Abbonamento e Pagamenti

Alcune funzionalità dell'app potrebbero richiedere un abbonamento. Le tariffe dell'abbonamento saranno comunicate prima dell'acquisto.

I pagamenti vengono elaborati tramite piattaforme di terze parti e accetti di rispettare i loro termini e condizioni.

Gli abbonamenti potrebbero rinnovarsi automaticamente a meno che non vengano cancellati secondo la politica di cancellazione dettagliata nelle impostazioni dell'abbonamento.

Condotta Proibita

Accetti di non:

Utilizzare i Servizi per scopi illegali o fraudolenti.

Caricare, pubblicare o condividere contenuti offensivi, diffamatori o che violino i diritti altrui.

Interferire con il funzionamento dei Servizi o tentare di ottenere accesso non autorizzato ai nostri sistemi.

Proprietà Intellettuale

Tutti i contenuti, le funzionalità e le funzionalità fornite tramite l'app, inclusi testi, grafica, loghi e software, sono di proprietà di [Nome della Tua Azienda] o dei suoi licenziatari e sono protetti da leggi sul diritto d'autore, marchi e altre leggi sulla proprietà intellettuale.

Non puoi riprodurre, distribuire o utilizzare i contenuti per scopi commerciali senza il nostro esplicito permesso.

Collegamenti e Servizi di Terze Parti

L'app può includere collegamenti a siti web o servizi di terze parti. Non approviamo né ci assumiamo responsabilità per i contenuti, i prodotti o i servizi di terze parti. Usa i servizi di terze parti a tuo rischio.

Risoluzione

Ci riserviamo il diritto di sospendere o terminare il tuo accesso all'app a nostra discrezione, senza preavviso, per qualsiasi violazione di questi Termini o altre condotte ritenute inappropriate.

Limitazione di Responsabilità

Nella misura massima consentita dalla legge, SpearheadSolutionssolutions non sarà responsabile per eventuali danni derivanti o correlati al tuo utilizzo o all'incapacità di utilizzare l'app.

`,
                  privacyPolicyContent: `
1. Informazioni che Raccogliamo
Potremmo raccogliere e trattare i seguenti tipi di informazioni:

a. Informazioni Personali:
Nome, indirizzo email e qualsiasi altro dettaglio fornito durante la creazione dell'account o l'abbonamento.

b. Informazioni Non Personali:

Dati di utilizzo, come interazioni con l'app, funzionalità utilizzate e durata delle sessioni.

Dati del dispositivo, inclusi indirizzo IP, sistema operativo e tipo di browser.

c. Dati di Salute e Benessere (Facoltativi):
Informazioni inserite per monitorare sessioni di meditazione, stato d'animo o altre metriche di benessere.

2. Come Utilizziamo le Tue Informazioni
Potremmo utilizzare le informazioni raccolte per i seguenti scopi:

Personalizzare la tua esperienza e fornire contenuti di meditazione su misura.

Migliorare la funzionalità, le prestazioni e la soddisfazione dell'app.

Comunicare aggiornamenti, promozioni o altre informazioni importanti.

Analizzare le tendenze di utilizzo dell'app e migliorare i nostri servizi.

3. Condivisione delle Tue Informazioni
Non vendiamo, scambiamo o noleggiamo le tue informazioni personali a terzi. Potremmo condividere informazioni nelle seguenti situazioni:

Con Fornitori di Servizi: Fornitori di terze parti affidabili che supportano la funzionalità dell'app (es. analisi, notifiche).

Per Ragioni Legali: Quando richiesto dalla legge o per proteggere i diritti, la sicurezza e la proprietà di [Nome dell'App di Meditazione] e dei suoi utenti.

4. Sicurezza dei Dati
Adottiamo misure di sicurezza standard del settore per proteggere i tuoi dati. Tuttavia, nessun metodo di trasmissione o archiviazione è sicuro al 100% e non possiamo garantire una sicurezza assoluta.

5. Le Tue Scelte sulla Privacy
Hai il diritto di:

Accedere, modificare o eliminare le informazioni del tuo account all'interno dell'app.

Rinunciare a ricevere comunicazioni di marketing seguendo il link per annullare l'iscrizione nelle email.

Limitare o restringere i dati forniti regolando le preferenze dell'app.

6. Link a Terze Parti
La nostra app potrebbe contenere collegamenti a siti web o servizi di terze parti. Non siamo responsabili delle pratiche sulla privacy o del contenuto di questi siti esterni.

7. Privacy dei Minori
La nostra app non è destinata a bambini di età inferiore ai 13 anni. Non raccogliamo consapevolmente informazioni personali da bambini sotto i 13 anni.

8. Modifiche a Questa Politica sulla Privacy
Potremmo aggiornare periodicamente questa politica. La versione aggiornata sarà indicata dalla data "Ultimo Aggiornamento" nella parte superiore di questa pagina. L'uso continuato dell'app implica l'accettazione della politica aggiornata.

9. Contattaci
Se hai domande o dubbi su questa Politica sulla Privacy, contattaci a:
Email: SpearheadSolutionssolutions.com
Indirizzo: 23/13 Kamarajar Street, Coimbatore`,
                  privacyPolicy: 'politica sulla riservatezza',
                  support: 'Support and Assistance',
                  supportContent: `
1. Domande frequenti (FAQ):
Prima di contattarci, visita il nostro Centro assistenza o la sezione FAQ nell'app per trovare risposte rapide alle domande più comuni, tra cui:

Come reimpostare la password.
Risoluzione dei problemi di prestazioni dell'app.
Dettagli di abbonamento e pagamento.
2. Team di assistenza clienti:
Per assistenza personalizzata, contatta il nostro team di supporto tramite i seguenti canali:

Email: spearheadsolutions.com
Telefono: 9677806554
Chat dal vivo: accessibile direttamente dall'app nella sezione "Supporto".
3. Feedback e suggerimenti:
Apprezziamo il tuo feedback per aiutarci a migliorare la nostra app e i nostri servizi. Utilizza l'opzione "Feedback" nelle impostazioni dell'app per condividere opinioni, suggerimenti o segnalare problemi.

4. Assistenza tecnica:
In caso di problemi tecnici, assicurati che:

Stai utilizzando la versione più recente dell'app.
Il tuo dispositivo soddisfi i requisiti minimi di sistema.
Disponga di una connessione internet stabile.
Per ulteriori informazioni sulla risoluzione dei problemi, contatta il nostro team tecnico tramite la sezione Supporto dell'app. Fornisci una descrizione dettagliata del problema, inclusi screenshot, se possibile.

5. Tempi di risposta:
Miriamo a rispondere a tutte le richieste entro 24-48 ore. Tuttavia, i tempi di risposta possono variare durante i fine settimana e i giorni festivi.`,
                  chooseAnOption: `Scegli un'opzione`,
                  takePhoto: `Scatta foto`,
                  chooseFromGallery: 'Scegli dalla Galleria',
                  cancel: 'Cancellare',
                  letsStart: `Cominciamo`,
                  emailAndPasswordMismatch: `No!! Questa combinazione non funziona. L'indirizzo email e la password non corrispondono.`,
                  pleaseCheckYourInternetConnection: `Si prega di controllare la connessione Internet`,
                  serverNotReachable: 'Server irraggiungibile. Riprova più tardi.',
                  pleaseContactAdmin: `Si prega di contattare l'amministratore`,
                  UserDetailsMismatch: `I dettagli dell'utente non corrispondono`,
                  OtpVerifiedSucesfully: 'OTP verificata con successo',
                  OtpVerificationError: 'Errore di verifica OTP',
                  OtpSendError: 'Errore di invio OTP',
                  ResetPasswordError: 'Errore di reimpostazione della password',
                  signInError: 'Errore di accesso',
                  singInInProgress: 'Accesso in corso...',
                  signInCanceled: 'Accesso annullato',
                  youHaveNoAccountPleaseRegister: 'Non hai un account su Beam, registrati',
                  WelcomeDetailsFetchSuccessfully: `Benvenuti nell'app Beam`,
                  RecommededQuestionsDataFetchSuccessfully: 'Domande consigliate Recupero dati riuscito',
                  dataFetchError: 'Errore durante il recupero dei dati',
                  recommendedAnswerStoreSuccessfully: 'Risposta suggerita memorizzata correttamente',
                  userPreferenceUpdateError: `Errore durante l'aggiornamento delle preferenze dell'utente`,
                  signInWithGoodle: 'Accedi con Google',
                  iAgreeToThe: 'Accetto il',
                  errorRemoveDataFromAsyncStorage: 'Errore durante la rimozione dei dati di archiviazione asincroni',
                  loginFailed: 'Oops! Non siamo riusciti a trovare un account con questo indirizzo email. Pronti a unirvi a noi? Registratevi subito!',
                  invalidGmail: 'Ungültige E-Mail-Adresse',
                  emailRequired: 'E-Mail-Adresse ist erforderlich',
                  MobileNumbercharacterslength: 'Die Handynummer muss zwischen 10 und 15 Zeichen lang sein',
                  MobileNumberIsRequired: 'Handynummer ist erforderlich',
                  usernameIsTooLong: 'Benutzername ist zu lang',
                  usernameIsEmpty: 'Benutzername ist erforderlich',
                  firstnameIsTooLong: 'Vorname ist zu lang',
                  lastnameIsTooLong: 'Nachname ist zu lang',
                  passwordIsTooLong: 'Passwort ist zu lang',
                  passwordIdMandatory: 'Passwort ist erforderlich',
                  confirmpasswordIsTooLong: 'Bestätigungspasswort ist zu lang',
                  confirmpasswordIdMandatory: 'Bestätigungspasswort ist erforderlich',
                  emailIdIsTooLong: 'E-Mail-Adresse ist zu lang',
                  pleaseFillThePasscode: 'Bitte geben Sie den Zugangscode ein',
                  invalidPasscode: 'Ungültiger Zugangscode',
                  PleaseFillInAllMandatoryFields: 'Bitte füllen Sie alle Pflichtfelder aus',
                  PasswordIncorrect: 'Passwort ist falsch',
                  AccountLockedDueTOTooManyFailedLoginAttempts: 'Konto gesperrt aufgrund zu vieler fehlgeschlagener Anmeldeversuche',
                  recentlyUsed: 'Kürzlich verwendet:',
                  popularChoice: 'Beliebte Wahl:',
                  hello: 'Hallo',
                  welcomeTOBeam: 'Willkommen bei Beam,',
                  howCanWeBrightenYourDay: '! Wie können wir Ihren Tag erhellen?',
                  todaysFocus: 'Der heutige Fokus',
                  yourSubscriptionWillEndSoon: 'Ihr Abonnement endet bald. Bitte erneuern Sie Ihr Abonnement.',
                  skipForNow: 'Für jetzt überspringen',
                  subscribe: 'Abonnieren',
                  howAreYouFeeling: 'Wie fühlen Sie sich?',
                  tired: 'Müde',
                  stress: 'Stress',
                  breathe: 'Atmen',
                  sleep: 'Schlafen',
                  category: 'Kategorie',
                  subCategory: 'Unterkategorie',
                  title: 'Titel',
                  narrator: 'Erzähler',
                  author: 'Autor',
                  loading: 'Laden',
                  favorite: 'Favorit',
                  profile: 'Profil',
                  settings: 'Einstellungen',
                  notification: 'Benachrichtigung',
                  logout: 'Abmelden',
                  language: 'Sprache',
                  timer: 'Timer',
                  changePassword: 'Passwort ändern',
                  episodeNO: 'Folge Nr.: ',
                  stressReleifActivity: 'Stressabbau-Aktivität •',
                  freeSubscriptionIsComplete: 'Kostenloses Abonnement abgeschlossen. Abonnieren Sie exklusive Programme.',
                  video: 'Video',
                  audio: 'Audio',
                  week: 'Woche',
                  month: 'Monat',
                  total: 'Gesamt',
                  joinDate: 'Beitrittsdatum: ',
                  planStatus: 'Planstatus: ',
                  activity: 'Aktivität',
                  age: 'Alter',
                  subscription: 'Abonnement',
                  chooseOption: 'Scegli opzione',
                  sunday: 'Domenica',
                  monday: 'Lunedì',
                  tuesday: 'Martedì',
                  wednesday: 'Mercoledì',
                  thursday: 'Giovedì',
                  friday: 'Venerdì',
                  saturday: 'Sabato',
                  noAccountFound: 'Kein Konto gefunden',
                  looksLikeyourenewhereWanttocreateanaccount: 'Es sieht so aus, als wären Sie neu hier. Möchten Sie ein Konto erstellen?',
                  more: 'Mehr',
                  start: 'Avvia',
                  stop: 'Ferma',
                  feedback: 'Feedback',
                  rate: 'Valuta',
                  remarks: 'Osservazioni',
                  submit: 'Invia',
                  yourFeedbackIncompletePleaseRateExperienceLeaveCommentRemarkField: 'Il tuo feedback è incompleto! Valuta la tua esperienza e lascia un commento nel campo delle osservazioni.',
                  "remainders": "Promemoria",
                  "autoPlayMode": "Modalità riproduzione automatica:",
                  "audioOnlyMode": "Solo modalità audio:",
                  "darkMode": "Modalità scura:",
                  "on": "ATTIVO",
                  "off": "DISATTIVO",
                  "time": "Ora",
                  "programme": "Programma",
                  "reminders": "Promemoria",
                  "active": "Attivo",
                  "reminderType": "Tipo di promemoria",
                  "Time": "Ora",
                  "true": "Vero",
                  "false": "Falso"
            }
      },
};

i18n
      .use(initReactI18next)
      .init({
            resources,
            lng: 'en',
            fallbackLng: 'en',
            debug: true,
            interpolation: {
                  escapeValue: false,
            }
      });

export default i18n;

