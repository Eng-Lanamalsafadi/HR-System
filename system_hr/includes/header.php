<?php
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>HR System</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; }
        .header { background-color: #333; color: #fff; padding: 10px; text-align: center; }
        .sidebar { width: 200px; background: #f4f4f4; float: left; height: 100vh; padding-top: 20px; }
        .sidebar a { display: block; padding: 10px; color: #333; text-decoration: none; }
        .sidebar a:hover { background: #ddd; }
        .content { margin-left: 210px; padding: 20px; }
        .footer { clear: both; background-color: #333; color: #fff; text-align: center; padding: 10px; position: fixed; bottom: 0; width: 100%; }
    </style>
</head>
<body>
<div class="header">
    <h1>HR Management System</h1>
</div>
