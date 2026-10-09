/** Phase 2 database contract. These row types mirror the planned Lovable Cloud schema. */
export type Database = {
  public: { Tables: {
    profile: { Row: { id:string; name:string; title:string; short_bio:string; long_bio:string; email:string; phone:string; location:string; cv_url:string; profile_image:string } };
    socials: { Row: { id:string; platform:string; url:string; icon:string; order:number } };
    skills: { Row: { id:string; category:string; name:string; icon:string; order:number } };
    projects: { Row: { id:string; slug:string; name:string; tagline:string; description:string; long_description:string; cover_image:string; video_url:string|null; github_url:string|null; live_url:string|null; category:string; featured:boolean; order:number } };
    project_features: { Row: { id:string; project_id:string; feature_text:string; order:number } };
    project_tech: { Row: { id:string; project_id:string; tech_name:string } };
    project_screenshots: { Row: { id:string; project_id:string; image_url:string; label:string; order:number } };
    experience: { Row: { id:string; title:string; company:string; start_date:string; end_date:string|null; description:string; order:number } };
    stats: { Row: { id:string; label:string; value:string; order:number } };
    certificates: { Row: { id:string; title:string; issuer:string; provider:string; date_label:string; issued_on:string; description:string; skills:string[]; preview_image:string; file_url:string; order:number } };
    contact_messages: { Row: { id:string; name:string; email:string; subject:string; message:string; created_at:string; is_read:boolean } };
  }};
};
/* Planned tables: profile, socials, skills, projects, project_features,
   project_tech, project_screenshots, experience, stats, contact_messages. */
