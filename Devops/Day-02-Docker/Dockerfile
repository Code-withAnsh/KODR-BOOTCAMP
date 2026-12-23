# ek project ke andar ek hi docker fike hum rkhte hai aur iske andar
# hum instructions ko rkhte hai

# maine docker se ket suppose python ka image download kiya
# jo image system per aa jayegi jab image run karunga toh image run
#  karne per
# wo container ban jayega chuki image python ki hai toh container me python rhega
# aur ab hum apna python ka code uske andar urn kar skte hai

FROM node:22
 #node v22 per hum apni image bana rhe honge
WORKDIR /app
#is se ek folder create hoga /app issi ke andar server ka sara
#code jayega

COPY ./package-lock.json .
COPY ./package.json .
RUN npm install
#ab ye teen line se hoga ye ki linux machine per packages ki help
# se node module install hoga jkyunki use hum push na krte dockerignore me
#rkhte hai

COPY . .
# first . means current folder jiske andar docker file hai uske andar
#Jitni bhi cheeze hai aur second . mtlb use app folder ke andar paste kar do

RUN npm run build

EXPOSE 3000

CMD ["npm","run","dev"]
#it executes when image runs


 #run this docker build -t kodr-first-image . after that node v22 download hoga aur image ban jayega
 #docker images --> iss command se hum images ko dekh skte hai

# docker run -p 8080:3000 kodr-first-image--> iss se hoga kya apna container execute hoga docker ke andar
#jo virtual machine linux hai uske andar aur contAINER as a process ki trh run hoti hai

#docker container ls --> to list running container
#docker kill id --> to kill running docker by their id

#let suppose hum koi bhi changes karte hai code me toh phle ts ko js me badlo npm run build
#then uske baad phir se apna docker image banao  docker build -t kodr-first-image .
# then again port mapping karte hai docker run -p 8080:3000 kodr-first-image kyunki
#Pichli baar jab humne app.ts me chanhge kiya tha ek naya ap/health add kiya tha
#toh 8080 per wo update na hua tha ab ye ho jayega phle pichla chlta hua port khaali kar lo
# docker container stop id
