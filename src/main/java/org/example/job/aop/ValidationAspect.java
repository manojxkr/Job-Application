package org.example.job.aop;

import org.slf4j.Logger;
// import org.aspectj.lang.ProceedingJoinPoint;
// import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class ValidationAspect {
    public static final Logger logger = LoggerFactory.getLogger(ValidationAspect.class);

    // @Around("execution(* org.example.job.service.JobService.getAllJobs(..))")
    // public Object validationAndUpdate(ProceedingJoinPoint jp, int postId) throws Throwable {
    //     if (postId < 0) {
    //         logger.info("PostId is negative ,updating it");
    //         postId = -postId;
    //         logger.info("new Value", postId);

    //     }
    //     Object object = jp.proceed(new Object[] { postId });
    //     return object;

    // }

}