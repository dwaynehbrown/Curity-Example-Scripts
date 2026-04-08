var listeners = {

  AccessTokenAuthenticationEvent: logEvent,
  AccessTokenOAuthEvent: logEvent,
  AccountCreatedScimEvent: logEvent,
  AccountDeletedScimEvent: logEvent,
  AccountEvent: logEvent,
  AccountReadScimEvent: logEvent,
  AccountSearchScimEvent: logEvent,
  AccountUpdatedScimEvent: logEvent,
  ActivatedAccountEvent: logEvent,
  AuditableEvent: logEvent,
  AuthenticationAttemptEvent: logEvent,
  AuthenticationEvent: logEvent,
  AuthorizationCodeOAuthEvent: logEvent,
  BackchannelAuthenticationEvent: logEvent,
  ClientAuthenticationEvent: logEvent,
  ConfigurationChangedSystemEvent: logEvent,
  ConsentorCompleteOAuthEvent: logEvent,
  ConsumedAuthorizationCodeOAuthEvent: logEvent,
  ConsumedDeviceCodeOAuthEvent: logEvent,
  ConsumedInitialAccessTokenDcrOAuthEvent: logEvent,
  CreatedAccountEvent: logEvent,
  CreatedDeviceEvent: logEvent,
  CreatedSsoSessionEvent: logEvent,
  CredentialManagerEvent: logEvent,
  DelegationOauthEvent: logEvent,
  DeletedAccountEvent: logEvent,
  DeletedDeviceEvent: logEvent,
  DeniedIntrospectionOAuthEvent: logEvent,
  DeviceCodeOAuthEvent: logEvent,
  DeviceEvent: logEvent,
  DeviceUpdatedEvent: logEvent,
  Event: logEvent,
  FailedAuthenticationActionEvent: logEvent,
  FailedAuthenticationEvent: logEvent,
  FailureBackchannelAuthenticationEvent: logEvent,
  FailureClientAuthenticationEvent: logEvent,
  IdTokenOAuthEvent: logEvent,
  InitialAccessTokenDcrOAuthEvent: logEvent,
  IntrospectionOAuthEvent: logEvent,
  IssuedAccessTokenOAuthEvent: logEvent,
  IssuedAuthorizationCodeOAuthEvent: logEvent,
  IssuedDelegationOAuthEvent: logEvent,
  IssuedDeviceCodeOAuthEvent: logEvent,
  IssuedIdTokenOAuthEvent: logEvent,
  IssuedInitialAccessTokenDcrOAuthEvent: logEvent,
  IssuedRefreshTokenOAuthEvent: logEvent,
  LinkedAccountEvent: logEvent,
  LoginAuthenticationEvent: logEvent,
  LogoutAuthenticationEvent: logEvent,
  OAuthEvent: logEvent,
  PasswordUpdatedCredentialManagerEvent: logEvent,
  PendingCompletionAuthenticationActionEvent: logEvent,
  ProfileAddedSystemEvent: logEvent,
  RefreshTokenOAuthEvent: logEvent,
  RegisteredDcrClientOAuthEvent: logEvent,
  RestartAuthenticationActionEvent: logEvent,
  RevokedAccessTokenOAuthEvent: logEvent,
  RevokedDelegationOAuthEvent: logEvent,
  RevokedDelegationScimEvent: logEvent,
  RevokedInitialAccessTokenDcrOAuthEvent: logEvent,
  RevokedRefreshTokenOAuthEvent: logEvent,
  ScimEvent: logEvent,
  SessionEvent: logEvent,
  StartedBackchannelAuthenticationEvent: logEvent,
  SuccessAuthenticationActionEvent: logEvent,
  SuccessAuthenticationEvent: logEvent,
  SuccessBackchannelAuthenticationEvent: logEvent,
  SuccessClientAuthenticationEvent: logEvent,
  SuccessfulVerificationCredentialManagerEvent: logEvent,
  SuccessSsoAuthenticationEvent: logEvent,
  SystemEvent: logEvent,
  TokenOAuthEvent: logEvent,
  UnlinkedAccountEvent: logEvent,
  UserAuthenticationEvent: logEvent,
  UserConsentedOAuthEvent: logEvent,
  UserInfoOAuthEvent: logEvent

};

function logEvent(context, event) {

//   var eventName = event.getClass().getSimpleName();


    try {

       
        var eventName = event.getClass().getSimpleName();
        logger.info("CURITY_EVENT " + eventName);


        var audit = null;

        var sessionId = null;
        var user = null;
        var client = null;
        var resource = null;
        var authenticatedSubject = null;
        var authenticatedClient = null;
        var acr = null;
        var endpoint = null;
        var authenticator = null;
        var scopes = null;

        if (event.getAuditData) {
            audit = event.getAuditData();
        }

        if (audit != null) {

            if (audit.getSession) {
                sessionId = audit.getSession();
            }

            if (audit.getSubject) {
                user = audit.getSubject();
            }

            if (audit.getClient) {
                client = audit.getClient();
            }

            if (!client && audit.getAuthenticatedClient) {
                authenticatedClient = audit.getAuthenticatedClient();
            }

            if (audit.getResource) {
                resource = audit.getResource();
            }

            if (audit.getAuthenticatedSubject) {
                authenticatedSubject = audit.getAuthenticatedSubject();
            }

            if (audit.getAcr) {
                acr = audit.getAcr();
            }

            if (audit.getEndpoint) {
                endpoint = audit.getEndpoint();
            }

            if (audit.getAuthenticator) {
                authenticator = audit.getAuthenticator();
            }

            if (audit.getScopes) {
                scopes = audit.getScopes();
            }

        }

        logger.info(JSON.stringify({
            event: eventName,
            user: user,
            client: client,
            authenticatedClient: authenticatedClient,
            authenticatedSubject: authenticatedSubject,
            resource: resource,
            acr: acr,
            endpoint: endpoint,
            authenticator: authenticator,
            session: sessionId,
            scopes: scopes
        }));

    } catch (e) {

        logger.error("curity.listener.error " + e);

    }

}

listeners;