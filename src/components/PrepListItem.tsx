import React from 'react';
import { clsx } from 'clsx';
import { Clock, CheckCircle, Circle, Star } from 'lucide-react';
import { PrepListTask } from '../types';

interface PrepListItemProps {
  task: PrepListTask;
  onToggle: (taskId: string) => void;
  variant?: 'default' | 'completed' | 'priority';
}

export function PrepListItem({ task, onToggle, variant = 'default' }: PrepListItemProps) {
  const isPriority = task.priorityRank === 1;
  const actualVariant = task.completed ? 'completed' : isPriority ? 'priority' : variant;

  return (
    <div className={clsx(
      'card p-4 transition-all duration-200 cursor-pointer hover:shadow-lg',
      {
        'border-accent bg-accent/5': actualVariant === 'priority',
        'border-success bg-success/5 opacity-75': actualVariant === 'completed',
      }
    )}
    onClick={() => onToggle(task.id)}
    >
      <div className="flex items-start space-x-3">
        <button
          className="mt-0.5 flex-shrink-0"
          onClick={(e) => {
            e.stopPropagation();
            onToggle(task.id);
          }}
        >
          {task.completed ? (
            <CheckCircle className="h-5 w-5 text-success" />
          ) : (
            <Circle className="h-5 w-5 text-textMuted hover:text-accent transition-colors" />
          )}
        </button>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className={clsx(
              'font-medium text-sm',
              task.completed && 'line-through text-textMuted'
            )}>
              Prep {task.prepQuantity}x {task.recipe?.name || `Recipe ${task.recipeId}`}
            </h3>
            {isPriority && !task.completed && (
              <Star className="h-4 w-4 text-accent fill-current" />
            )}
          </div>
          
          <p className="text-xs text-textMuted mb-2">{task.notes}</p>
          
          <div className="flex items-center space-x-4 text-xs text-textMuted">
            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3" />
              <span>{task.estimatedTime} min</span>
            </div>
            <span>Priority {task.priorityRank}</span>
          </div>
        </div>
      </div>
    </div>
  );
}