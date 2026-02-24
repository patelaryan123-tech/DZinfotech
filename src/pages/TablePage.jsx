import React, { useState, useMemo } from 'react';
import {
    useReactTable,
    getCoreRowModel,
    flexRender,
    createColumnHelper
} from '@tanstack/react-table';
import { useSelector, useDispatch } from 'react-redux';
import { updateEntry, deleteEntry } from '../store/formSlice';
import { useQuery } from '@tanstack/react-query';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Edit2, Trash2, Check, X, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const columnHelper = createColumnHelper();

const TablePage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const entries = useSelector(state => state.form.entries);

    // TanStack Query to manage the "data fetching" from Redux
    const { data: tableData, status, fetchStatus } = useQuery({
        queryKey: ['formEntries', entries],
        queryFn: () => entries,
    });

    const [editingId, setEditingId] = useState(null);
    const [tempData, setTempData] = useState({});

    const handleEdit = (row) => {
        setEditingId(row.id);
        setTempData(row);
    };

    const handleSave = () => {
        dispatch(updateEntry({ id: editingId, data: tempData }));
        setEditingId(null);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this entry?')) {
            dispatch(deleteEntry(id));
        }
    };

    const columns = useMemo(() => [
        columnHelper.accessor('firstName', {
            header: 'First Name',
            cell: info => {
                const id = info.row.original.id;
                return editingId === id ? (
                    <Input
                        value={tempData.firstName}
                        onChange={e => setTempData({ ...tempData, firstName: e.target.value })}
                        autoFocus
                    />
                ) : info.getValue();
            },
        }),
        columnHelper.accessor('lastName', {
            header: 'Last Name',
            cell: info => {
                const id = info.row.original.id;
                return editingId === id ? (
                    <Input
                        value={tempData.lastName}
                        onChange={e => setTempData({ ...tempData, lastName: e.target.value })}
                    />
                ) : info.getValue();
            },
        }),
        columnHelper.accessor('email', {
            header: 'Email',
            cell: info => {
                const id = info.row.original.id;
                return editingId === id ? (
                    <Input
                        value={tempData.email}
                        onChange={e => setTempData({ ...tempData, email: e.target.value })}
                    />
                ) : info.getValue();
            },
        }),
        columnHelper.accessor('phone', {
            header: 'Phone',
            cell: info => {
                const id = info.row.original.id;
                return editingId === id ? (
                    <Input
                        value={tempData.phone}
                        onChange={e => setTempData({ ...tempData, phone: e.target.value })}
                    />
                ) : info.getValue();
            },
        }),
        columnHelper.accessor('actions', {
            header: 'Actions',
            cell: info => {
                const row = info.row.original;
                const isEditing = editingId === row.id;

                return (
                    <div className="flex gap-2">
                        {isEditing ? (
                            <>
                                <Button variant="success" onClick={handleSave} title="Save">
                                    <Check size={16} />
                                </Button>
                                <Button variant="danger" onClick={() => setEditingId(null)} title="Cancel">
                                    <X size={16} />
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button variant="secondary" onClick={() => handleEdit(row)} title="Edit">
                                    <Edit2 size={16} />
                                </Button>
                                <Button variant="danger" onClick={() => handleDelete(row.id)} title="Delete">
                                    <Trash2 size={16} />
                                </Button>
                            </>
                        )}
                    </div>
                );
            },
        }),
    ], [editingId, tempData]);

    const table = useReactTable({
        data: tableData || [],
        columns,
        getCoreRowModel: getCoreRowModel(),
    });


    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card"
            style={{ maxWidth: '1200px', width: '100%' }}
        >
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1>Registered Employees</h1>
                    <p className="subtitle">Manage and edit employee details inline.</p>
                </div>
                <Button variant="secondary" onClick={() => navigate('/')}>
                    <ArrowLeft size={18} /> Back to Form
                </Button>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        {table.getHeaderGroups().map(headerGroup => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map(header => (
                                    <th key={header.id}>
                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map(row => (
                            <tr key={row.id}>
                                {row.getVisibleCells().map(cell => (
                                    <td key={cell.id}>
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
                {(!tableData || tableData.length === 0) && (
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <Trash2 size={24} />
                        </div>
                        <h3>No records found</h3>
                        <p>Start by adding some employees on the form page.</p>
                    </div>
                )}
            </div>

            <div className="query-debug-panel">
                <h3>TanStack Query Metadata</h3>
                <div className="query-stat">
                    <span className="query-stat-key">Query Key:</span>
                    <span className="query-stat-value">['formEntries', entries]</span>
                </div>
                <div className="query-stat">
                    <span className="query-stat-key">Status:</span>
                    <div className="flex items-center gap-2">
                        <div className={`query-status-dot ${status}`}></div>
                        <span className="query-stat-value" style={{ textTransform: 'capitalize' }}>{status}</span>
                    </div>
                </div>
                <div className="query-stat">
                    <span className="query-stat-key">Fetch Status:</span>
                    <span className="query-stat-value" style={{ textTransform: 'capitalize' }}>{fetchStatus}</span>
                </div>
                <div className="query-stat">
                    <span className="query-stat-key">Data Count:</span>
                    <span className="query-stat-value">{tableData?.length || 0}</span>
                </div>
            </div>
        </motion.div>
    );
};

export default TablePage;
