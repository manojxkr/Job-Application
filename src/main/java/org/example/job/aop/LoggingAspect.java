package org.example.job.aop;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.After;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
@Aspect
@Component
public class LoggingAspect {
    public static final Logger logger=LoggerFactory.getLogger(LoggingAspect.class);
   
    @Before("execution(* org.example.job.service.JobService.getAllJobs(..))")
    public void logMethodCall(JoinPoint joinPoint)
    {
        logger.info("Method Called "+joinPoint.getSignature().getName());
    }
    
    @After("execution(* org.example.job.service.JobService.getAllJobs(..))")
    public void logMethodExecuted(JoinPoint joinPoint) {
        logger.info("Method Executead " + joinPoint.getSignature().getName());
    }
    
    @AfterThrowing("execution(* org.example.job.service.JobService.getAllJobs(..))")
    public void logMethodCrashead(JoinPoint joinPoint) {
        logger.info("Method has some isseus " + joinPoint.getSignature().getName());
    }
    
    @AfterReturning("execution(* org.example.job.service.JobService.getAllJobs(..))")
    public void logMethodExecutedSuccess(JoinPoint joinPoint) {
        logger.info("Method Executed Successfully " + joinPoint.getSignature().getName());
    }
    
}
