import List "mo:core/List";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  type ContactSubmission = {
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
  };

  let submissions = List.empty<ContactSubmission>();

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, subject : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      name;
      email;
      subject;
      message;
    };
    submissions.add(submission);
  };

  public query ({ caller }) func getContactSubmissions() : async [ContactSubmission] {
    submissions.toArray();
  };
};
