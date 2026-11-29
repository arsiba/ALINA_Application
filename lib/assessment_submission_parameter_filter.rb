class AssessmentSubmissionParameterFilter
  ALL_PARAMETERS = [ /\A/ ].freeze
  SUBMISSION_PATH = %r{\A/+form/+submissions(?:\.[^/]+)?/*\z}

  def initialize(app)
    @app = app
    @quiet_dispatch_logger = ActiveSupport::Logger.new(nil)
  end

  def call(env)
    if env["REQUEST_METHOD"] == "POST" && SUBMISSION_PATH.match?(env["PATH_INFO"])
      env["action_dispatch.parameter_filter"] = ALL_PARAMETERS
      # Action Dispatch can log a malformed body verbatim at debug level.
      env["action_dispatch.logger"] = @quiet_dispatch_logger
    end

    @app.call(env)
  end
end
