import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendUp = true,
  accentColor = 'amber',
}) {
  const accentStyles = {
    amber: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    sky: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    orange: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  };

  const badgeClass = accentStyles[accentColor] || accentStyles.amber;

  return (
    <div className="bg-[#12161f] border border-slate-800/90 hover:border-slate-700/90 rounded-xl p-4 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-400">{title}</p>
          <p className="text-2xl font-bold text-white tracking-tight mt-1">{value}</p>
        </div>

        {Icon && (
          <div className={`p-2 rounded-lg border ${badgeClass}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      {(subtitle || trend) && (
        <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-slate-800/80">
          {subtitle ? (
            <span className="text-[11px] text-slate-400">{subtitle}</span>
          ) : (
            <span />
          )}

          {trend && (
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ${
                trendUp
                  ? 'bg-emerald-500/15 text-emerald-400'
                  : 'bg-rose-500/15 text-rose-400'
              }`}
            >
              {trendUp ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {trend}
            </span>
          )}
        </div>
      )}
    </div>
  );
}