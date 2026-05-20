package org.example.job.aop;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class PerformanceAspect {
    public static final Logger logger = LoggerFactory.getLogger(PerformanceAspect.class);

    @Around("execution(* org.example.job.service.JobService.getAllJobs(..))")
    public Object monitor(ProceedingJoinPoint jp) throws Throwable {
        Long start = System.currentTimeMillis();
        Object result = jp.proceed();
        Long end = System.currentTimeMillis();
        logger.info("Time taken   " + jp.getSignature().getName() + (end - start));
        return result;

    }
}
