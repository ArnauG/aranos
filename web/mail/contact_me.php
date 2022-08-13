<?php
// Check for empty fields
if(empty($_POST['name'])  		||
   empty($_POST['email']) 		||
   empty($_POST['phone']) 		||
   empty($_POST['message'])	||
   !filter_var($_POST['email'],FILTER_VALIDATE_EMAIL))
   {
	echo "No arguments Provided!";
	return false;
   }
	

$name = $_POST['name'];
$email_address = $_POST['email'];
$phone = $_POST['phone'];
$message = $_POST['message'];

/**
 * This example shows making an SMTP connection with authentication.
 */

//SMTP needs accurate times, and the PHP time zone MUST be set
//This should be done in your php.ini, but this is how to do it if you don't have access to that
date_default_timezone_set('Etc/UTC');

require 'PHPMailerAutoload.php';

//Create a new PHPMailer instance
$mail = new PHPMailer;
$mail->isSMTP();
$mail->SMTPDebug = 0;
$mail->Debugoutput = 'html';
$mail->Host = "voyagerii.dnssw.net";
$mail->Port = 25;
$mail->SMTPAuth = true;
$mail->Username = "info@aranos.cat";
$mail->Password = "INFO4r4n0sc4t";
$mail->setFrom('web@aranos.cat', 'First Last');
$mail->addReplyTo($email_address, $name);
$mail->addAddress('info@aranos.cat', 'John Doe');
$mail->Subject = "Contacte desde la web de:  $name";
$mail->Body = "Has rebut un missatge nou desde el formulari de contacte de la web.\n\n"."Aquests son els detalls:\n\nNom: $name\n\nEmail: $email_address\n\nTelèfon: $phone\n\nMissatge:\n$message";

if (!$mail->send()) {
    return false;
} else {
    return true;
}
	
?>