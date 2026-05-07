## Final Project

##### @Motorin Pavel, 2026-04-20

Open Source Web Programming

PROG3271 - Winter 2026 - Section 1

Milap Pancholi

Course Final Project
Pavel Motorin
2026, April 20

## Project goal

The project implements the backend of Reddit-like web forum.

## Components

The project includes following components:

Mongoose – ORM and MongoDB interface

Express – web-application framework

dotenv – library for environment variables

bcrypt – cryptography library

jsonwebtoken – library for work with Java Web Tokens

## Functionality

The project allows logged in users to view, create, update and delete post, to create and update comments, to like and unlike posts. Administrators also can create, update and delete publics (themed common topics), create, modify and delete users, view statistics for each user and all statistics.

## Data

Database creates and seeds with sample data after project run.
There are pre-created user admin01@test.com with password “123Qwerty” for testing purposes.

## Architecture

Project modules:

Authentication

	Includes authentication middleware and authorisation and authentication API routes
  
	Authentication module was implemented with help of in-class examples.

Controller

  Implements business logic

Infrastructure

  Contains Mongoose models and DB services

Routes

  Contains API endpoints

API

  All API endpoints require JSON body parameters

get "/global"
get "/user"
