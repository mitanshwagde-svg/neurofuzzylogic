import numpy as np
import skfuzzy as fuzz
from skfuzzy import control as ctrl

def get_fuzzy_system():
    # Inputs
    attendance = ctrl.Antecedent(np.arange(0, 101, 1), 'attendance')
    assignment = ctrl.Antecedent(np.arange(0, 101, 1), 'assignment')
    test = ctrl.Antecedent(np.arange(0, 101, 1), 'test')

    # Output
    performance = ctrl.Consequent(np.arange(0, 101, 1), 'performance')

    # Membership functions
    attendance['low'] = fuzz.trimf(attendance.universe, [0, 0, 50])
    attendance['medium'] = fuzz.trimf(attendance.universe, [40, 60, 80])
    attendance['high'] = fuzz.trimf(attendance.universe, [70, 100, 100])

    assignment['low'] = fuzz.trimf(assignment.universe, [0, 0, 40])
    assignment['medium'] = fuzz.trimf(assignment.universe, [30, 60, 80])
    assignment['high'] = fuzz.trimf(assignment.universe, [60, 100, 100])

    test['low'] = fuzz.trimf(test.universe, [0, 0, 40])
    test['medium'] = fuzz.trimf(test.universe, [30, 60, 80])
    test['high'] = fuzz.trimf(test.universe, [60, 100, 100])

    performance['poor'] = fuzz.trimf(performance.universe, [0, 0, 40])
    performance['average'] = fuzz.trimf(performance.universe, [30, 60, 80])
    performance['good'] = fuzz.trimf(performance.universe, [60, 100, 100])

    # Rules
    rules = [
        # Poor conditions
        ctrl.Rule(attendance['low'] & test['low'], performance['poor']),
        ctrl.Rule(attendance['low'] & assignment['low'], performance['poor']),
        ctrl.Rule(assignment['low'] & test['low'], performance['poor']),
        ctrl.Rule(attendance['low'] & test['medium'], performance['poor']),
        
        # Good conditions
        ctrl.Rule(attendance['high'] & test['high'], performance['good']),
        ctrl.Rule(assignment['high'] & test['high'], performance['good']),
        ctrl.Rule(attendance['high'] & assignment['high'], performance['good']),
        ctrl.Rule(assignment['high'] & test['medium'], performance['good']),
        
        # Average conditions
        ctrl.Rule(attendance['medium'] & test['medium'], performance['average']),
        ctrl.Rule(attendance['low'] & assignment['high'], performance['average']),
        ctrl.Rule(attendance['medium'] & assignment['medium'], performance['average']),
        ctrl.Rule(assignment['medium'] & test['medium'], performance['average']),
        
        # Catch-alls
        ctrl.Rule(test['high'] & attendance['medium'], performance['good']),
        ctrl.Rule(test['high'] & attendance['high'], performance['good']),
        ctrl.Rule(test['high'] & attendance['low'], performance['average'])
    ]

    system = ctrl.ControlSystem(rules)
    sim = ctrl.ControlSystemSimulation(system)
    return sim

def fuzzy_predict(a, ass, t):
    sim = get_fuzzy_system()
    sim.input['attendance'] = a
    sim.input['assignment'] = ass
    sim.input['test'] = t
    try:
        sim.compute()
        return sim.output['performance']
    except Exception as e:
        # Failsafe if rules don't cover a specific edge case
        return 50.0
