import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Line,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { MathDiagram as MathDiagramType } from '../types';
import { colors, fonts, radius } from '../theme/tokens';

interface MathDiagramProps {
  diagram: MathDiagramType;
}

export const MathDiagram: React.FC<MathDiagramProps> = ({ diagram }) => {
  return (
    <View style={styles.card}>
      {diagram.kind === 'fraction_bar' && (
        <View style={styles.center}>
          <Svg width={280} height={64} viewBox="0 0 280 64">
            {Array.from({ length: diagram.total }, (_, i) => {
              const segW = 260 / diagram.total;
              const x = 10 + i * segW;
              const shaded = i < diagram.shaded;
              return (
                <Rect
                  key={i}
                  x={x}
                  y={10}
                  width={segW}
                  height={42}
                  fill={shaded ? colors.teal : colors.bg}
                  stroke={colors.tealDark}
                  strokeWidth={2}
                />
              );
            })}
          </Svg>
          {diagram.label ? <Text style={styles.caption}>{diagram.label}</Text> : null}
        </View>
      )}

      {diagram.kind === 'clock' && (() => {
        const cx = 75;
        const cy = 75;
        const r = 62;
        const minAngle = ((diagram.minute * 6 - 90) * Math.PI) / 180;
        const hrAngle = ((((diagram.hour % 12) + diagram.minute / 60) * 30 - 90) * Math.PI) / 180;
        return (
          <View style={styles.center}>
            <Svg width={150} height={150} viewBox="0 0 150 150">
              <Circle cx={cx} cy={cy} r={r} fill={colors.surface} stroke={colors.teal} strokeWidth={5} />
              {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => {
                const a = ((n * 30 - 90) * Math.PI) / 180;
                const tx = cx + Math.cos(a) * 47;
                const ty = cy + Math.sin(a) * 47 + 4.5;
                return (
                  <SvgText
                    key={n}
                    x={tx}
                    y={ty}
                    fontSize={12}
                    fontWeight="bold"
                    fill={colors.ink}
                    textAnchor="middle"
                  >
                    {n}
                  </SvgText>
                );
              })}
              {/* Hour hand */}
              <Line
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(hrAngle) * 31}
                y2={cy + Math.sin(hrAngle) * 31}
                stroke={colors.ink}
                strokeWidth={5}
                strokeLinecap="round"
              />
              {/* Minute hand */}
              <Line
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(minAngle) * 44}
                y2={cy + Math.sin(minAngle) * 44}
                stroke={colors.writing}
                strokeWidth={3.5}
                strokeLinecap="round"
              />
              <Circle cx={cx} cy={cy} r={4.5} fill={colors.tealDark} />
            </Svg>
            {diagram.caption ? <Text style={styles.caption}>{diagram.caption}</Text> : null}
          </View>
        );
      })()}

      {diagram.kind === 'rectangle_dims' && (
        <View style={styles.center}>
          <Svg width={260} height={135} viewBox="0 0 260 135">
            <Rect
              x={38}
              y={26}
              width={176}
              height={84}
              rx={4}
              fill={colors.tealLight}
              stroke={colors.teal}
              strokeWidth={3}
            />
            {/* Width label (top) */}
            <SvgText
              x={126}
              y={18}
              fontSize={14}
              fontWeight="bold"
              fill={colors.tealDark}
              textAnchor="middle"
            >
              {diagram.widthLabel}
            </SvgText>
            {/* Height label (right) */}
            <SvgText
              x={224}
              y={72}
              fontSize={14}
              fontWeight="bold"
              fill={colors.tealDark}
              textAnchor="start"
            >
              {diagram.heightLabel}
            </SvgText>
          </Svg>
          {diagram.caption ? <Text style={styles.caption}>{diagram.caption}</Text> : null}
        </View>
      )}

      {diagram.kind === 'triangle_angles' && (
        <View style={styles.center}>
          <Svg width={260} height={145} viewBox="0 0 260 145">
            <Polygon
              points="40,120 220,120 142,24"
              fill={colors.readingLight}
              stroke={colors.reading}
              strokeWidth={3}
              strokeLinejoin="round"
            />
            <SvgText x={72} y={110} fontSize={13} fontWeight="bold" fill={colors.readingDark} textAnchor="middle">
              {diagram.angleA}
            </SvgText>
            <SvgText x={188} y={110} fontSize={13} fontWeight="bold" fill={colors.readingDark} textAnchor="middle">
              {diagram.angleB}
            </SvgText>
            <SvgText x={140} y={54} fontSize={13} fontWeight="bold" fill={colors.conventionsDark} textAnchor="middle">
              {diagram.angleC}
            </SvgText>
          </Svg>
          {diagram.caption ? <Text style={styles.caption}>{diagram.caption}</Text> : null}
        </View>
      )}

      {diagram.kind === 'number_line' && (() => {
        const count = Math.round((diagram.max - diagram.min) / diagram.step);
        const startX = 24;
        const endX = 256;
        const span = endX - startX;
        const pos = (v: number) => startX + ((v - diagram.min) / (diagram.max - diagram.min)) * span;
        return (
          <View style={styles.center}>
            <Svg width={280} height={74} viewBox="0 0 280 74">
              <Line x1={startX - 8} y1={38} x2={endX + 8} y2={38} stroke={colors.ink} strokeWidth={3} strokeLinecap="round" />
              {Array.from({ length: count + 1 }, (_, i) => {
                const v = diagram.min + i * diagram.step;
                const x = pos(v);
                return (
                  <React.Fragment key={v}>
                    <Line x1={x} y1={30} x2={x} y2={46} stroke={colors.ink} strokeWidth={2} />
                    <SvgText x={x} y={62} fontSize={11} fontWeight="bold" fill={colors.inkSoft} textAnchor="middle">
                      {v}
                    </SvgText>
                  </React.Fragment>
                );
              })}
              {diagram.marker !== undefined && (
                <>
                  <Circle cx={pos(diagram.marker)} cy={38} r={7} fill={colors.conventions} />
                  {diagram.markerLabel ? (
                    <SvgText x={pos(diagram.marker)} y={20} fontSize={13} fontWeight="bold" fill={colors.conventionsDark} textAnchor="middle">
                      {diagram.markerLabel}
                    </SvgText>
                  ) : null}
                </>
              )}
            </Svg>
          </View>
        );
      })()}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingVertical: 14,
    paddingHorizontal: 10,
    marginBottom: 16,
    alignItems: 'center',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: {
    fontFamily: fonts.bodyBold,
    fontSize: 12.5,
    color: colors.inkMuted,
    marginTop: 6,
    textAlign: 'center',
  },
});
