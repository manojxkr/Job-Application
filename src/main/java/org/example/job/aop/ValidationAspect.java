package org.example.job.aop;

import org.slf4j.Logger;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class ValidationAspect {
    public static final Logger logger = LoggerFactory.getLogger(ValidationAspect.class);


}