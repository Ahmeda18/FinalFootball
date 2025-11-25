import requests
from bs4 import BeautifulSoup

URL = "https://en.wikipedia.org/wiki/List_of_top_international_men%27s_football_goalscorers_by_country"

def get_top_scorers():
    response = requests.get(URL)
    soup = BeautifulSoup(response.text, "html.parser")
    
    table = soup.find("table", {"class": "wikitable"})
    rows = table.find_all("tr")[1:]

    data = []

    for row in rows:
        cols = row.find_all("td")
        if len(cols) >= 4:
            country = cols[0].text.strip()
            player = cols[1].text.strip()
            goals = cols[2].text.strip()
            caps = cols[3].text.strip()

            data.append({
                "country": country,
                "player": player,
                "goals": goals,
                "caps": caps
            })

    return data
