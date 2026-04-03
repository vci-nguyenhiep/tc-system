FROM mcr.microsoft.com/dotnet/aspnet:10.0-preview AS base
WORKDIR /app
EXPOSE 5000

FROM mcr.microsoft.com/dotnet/sdk:10.0-preview AS build
WORKDIR /src

COPY ["src/HRM.Domain/HRM.Domain.csproj", "src/HRM.Domain/"]
COPY ["src/HRM.Application/HRM.Application.csproj", "src/HRM.Application/"]
COPY ["src/HRM.Infrastructure/HRM.Infrastructure.csproj", "src/HRM.Infrastructure/"]
COPY ["src/HRM.API/HRM.API.csproj", "src/HRM.API/"]
RUN dotnet restore "src/HRM.API/HRM.API.csproj"

COPY . .
WORKDIR "/src/src/HRM.API"
RUN dotnet build "HRM.API.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "HRM.API.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENV ASPNETCORE_URLS=http://+:5000
ENTRYPOINT ["dotnet", "HRM.API.dll"]
