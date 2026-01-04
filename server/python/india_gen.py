import json
import random

# Enhanced Data Generator
# Goal: Create District/Constituency level granularity for "Realism"

class District:
    def __init__(self, name, state_name, terrain_difficulty, security_sensitivity, constituencies ):
        self.name = name
        self.state_name = state_name
        self.terrain = terrain_difficulty # 1.0 - 3.0
        self.security = security_sensitivity # 1 - 5
        self.constituencies = constituencies
        # Travel friction: Hours to cross or deploy within
        self.deployment_latency_hours = int(12 * terrain_difficulty) 

    def to_dict(self):
        return {
            "name": self.name,
            "state": self.state_name,
            "terrain": self.terrain,
            "security": self.security,
            "constituencies": self.constituencies,
            "latency": self.deployment_latency_hours
        }

def generate_enhanced_data():
    states_config = [
        # (Name, BaseTerrain, BaseSecurity, NumDistricts)
        ("Jammu & Kashmir", 2.8, 5, 20),
        ("Chhattisgarh", 1.6, 5, 27), # Bastar is 5
        ("Uttar Pradesh", 1.0, 2, 75),
        ("Kerala", 1.3, 2, 14),
        ("Maharashtra", 1.2, 2, 36),
        ("West Bengal", 1.1, 4, 23),
        ("Odisha", 1.4, 3, 30),
        ("Bihar", 1.0, 3, 38),
        ("Tamil Nadu", 1.0, 1, 38),
        ("Gujarat", 1.0, 1, 33),
        ("Assam", 1.4, 3, 31),
        ("Manipur", 2.0, 5, 16),
        ("Punjab", 1.0, 3, 22)
    ]
    
    # We will simulate ~400 districts across these key states to keep file size manageable but diverse
    
    districts = []
    
    for s_name, s_terrain, s_security, s_count in states_config:
        for i in range(1, s_count + 1):
            # Variance
            terr = s_terrain + random.uniform(-0.2, 0.5)
            sec = s_security
            
            # Specific hotspots logic
            d_name = f"{s_name}-D{i}"
            
            # Bastar Region logic
            if s_name == "Chhattisgarh" and i in [10, 11, 12, 13, 14]: 
                sec = 5 # Critical LWE
                d_name = f"Bastar-Cluster-{i}"
                terr = 2.0 # Jungle
            
            # Kashmir Valley logic
            if s_name == "Jammu & Kashmir" and i <= 5:
                sec = 5
                terr = 3.0
                d_name = f"Kashmir-Valley-{i}"
            
            seats = random.randint(3, 9)
            districts.append(District(d_name, s_name, round(terr, 2), sec, seats))

    full_data = {
        "districts": [d.to_dict() for d in districts],
        "meta": {
            "total_districts": len(districts),
            "description": "High-fidelity simulation data including specific LWE & Himalayan zones."
        }
    }
    
    with open("india_data_enhanced.json", "w") as f:
        json.dump(full_data, f, indent=2)

    # Bridge for legacy code
    with open("india_data.json", "w") as f:
         json.dump({"states": [], "districts": [d.to_dict() for d in districts]}, f, indent=2)

if __name__ == "__main__":
    generate_enhanced_data()
