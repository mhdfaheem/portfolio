export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-primary mb-8">About Me</h2>

        <div className="space-y-6 text-lg text-foreground leading-relaxed">
          <p>
            I’m a passionate Cloud Computing Engineer specializing in designing, deploying, and managing scalable, secure, and highly available cloud solutions. I focus on building cloud-native systems that solve real-world problems using modern infrastructure and distributed computing principles.
          </p>

          <p>
            My journey into cloud technology began with a curiosity about how large-scale systems operate behind the scenes—how applications scale, remain resilient, and serve millions of users reliably. Over time, I’ve developed strong expertise across cloud platforms, virtualization, containerization, and backend services, with hands-on experience in AWS, Linux, networking, and cloud architecture design.
          </p>

          <p>
            I strongly believe in automation, infrastructure as code, and cost-optimized cloud solutions. I prioritize clean system design, security best practices, and performance optimization while continuously staying updated with evolving cloud technologies and industry standards.
          </p>

          <p>
            Beyond hands-on implementation, I enjoy exploring cloud innovations, contributing to technical discussions, experimenting with new services, and sharing knowledge within the cloud and DevOps community. I’m driven by challenges that push me to architect better, more efficient cloud environments.
          </p>

          <p>
            I’m currently open to cloud engineering roles, DevOps opportunities, and freelance cloud consulting projects. If you’re looking to build, migrate, or optimize cloud infrastructure, I’d be glad to collaborate and help bring your ideas to production.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-xl font-semibold text-primary mb-2">Education</h3>
            <p className="text-muted-foreground">Self-taught & Passionate Student</p>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-xl font-semibold text-primary mb-2">Projects</h3>
            <p className="text-muted-foreground">3 Core Projects Developed</p>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-xl font-semibold text-primary mb-2">Learning</h3>
            <p className="text-muted-foreground">3+ Technologies Explored</p>
          </div>
        </div>
      </div>
    </section>
  );
}
