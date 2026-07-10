using System.Text.Json.Serialization;
using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

const string FrontendCorsPolicy = "FrontendCorsPolicy";

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// Serializa enums (ex: TipoTransacao) como texto ("Despesa"/"Receita") no
// JSON, em vez do número, pra ficar mais legível pro front-end.
builder.Services.AddControllers()
    .AddJsonOptions(options => options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

builder.Services.AddScoped<TransacaoService>();

// Libera o front-end (Vite, rodando em localhost:5173) a chamar esta API
// durante o desenvolvimento.
builder.Services.AddCors(options =>
{
    options.AddPolicy(FrontendCorsPolicy, policy =>
    {
        policy.WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

// Registra o AppDbContext usando SQLite. A connection string aponta para um
// arquivo local (appsettings.json: ConnectionStrings:Default), então os
// dados persistem em disco mesmo depois de fechar a aplicação.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Default")));

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors(FrontendCorsPolicy);
app.MapControllers();

app.Run();
