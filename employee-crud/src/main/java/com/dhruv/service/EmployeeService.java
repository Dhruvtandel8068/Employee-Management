package com.dhruv.service;

import com.dhruv.dto.EmployeeDTO;
import com.dhruv.model.entity.Employee;
import com.dhruv.repository.EmployeeRepository;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
public class EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    public Employee create(EmployeeDTO dto) {
        Employee employee = mapToEntity(dto);
        return repository.save(employee);
    }

    public Employee update(Long id, EmployeeDTO dto) {
        Employee emp = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        emp.setEmployeeId(dto.getEmployeeId());
        emp.setName(dto.getName());
        emp.setEmail(dto.getEmail());
        emp.setPhone(dto.getPhone());
        emp.setDepartment(dto.getDepartment());
        emp.setDesignation(dto.getDesignation());
        emp.setSalary(dto.getSalary());
        emp.setJoiningDate(dto.getJoiningDate());
        emp.setGender(dto.getGender());
        emp.setAddress(dto.getAddress());
        emp.setEmergencyContact(dto.getEmergencyContact());

        return repository.save(emp);
    }

    public Page<Employee> getAll(int page, int size, String search) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());

        if (search != null && !search.trim().isEmpty()) {
            return repository.findByNameContainingIgnoreCase(search, pageable);
        }

        return repository.findAll(pageable);
    }

    public Employee getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    private Employee mapToEntity(EmployeeDTO dto) {
        Employee employee = new Employee();
        employee.setEmployeeId(dto.getEmployeeId());
        employee.setName(dto.getName());
        employee.setEmail(dto.getEmail());
        employee.setPhone(dto.getPhone());
        employee.setDepartment(dto.getDepartment());
        employee.setDesignation(dto.getDesignation());
        employee.setSalary(dto.getSalary());
        employee.setJoiningDate(dto.getJoiningDate());
        employee.setGender(dto.getGender());
        employee.setAddress(dto.getAddress());
        employee.setEmergencyContact(dto.getEmergencyContact());
        employee.setStatus(Employee.Status.ACTIVE);
        return employee;
    }
}