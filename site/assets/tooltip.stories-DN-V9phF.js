import{j as r}from"./iframe-473M46_c.js";import{T as p,c as d,a as l,b as m}from"./tooltip-MM3uS-uE.js";import{B as c}from"./button-RVZfhR-y.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-HLccSbUK.js";import"./ReactStore-CNlkUu0G.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dn-mUsUm.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./useRenderElement-D6w3pe3F.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DS7V8_rc.js";import"./with-selector-CF55ebrP.js";import"./FloatingRootStore-D9UYe6p-.js";import"./useOpenChangeComplete-Codd9COy.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./useOnMount-qTRCISn7.js";import"./useTimeout-D-xbTA-D.js";import"./useTransitionStatus-D7q-qPXt.js";import"./store-DKYcd1C5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BTqmrD4b.js";import"./useBaseUiId-CHsVR87L.js";import"./safePolygon-sKEdlSjv.js";import"./useFocus-Nv_Pu-Hw.js";import"./usePopupHandleStore-aLEM-kgI.js";import"./FloatingPortalLite-mwr5OuUb.js";import"./usePositioner-CGBDuagx.js";import"./DirectionContext-CHLIBynv.js";import"./indicator-BC8qfmlw.js";import"./Button-LNBmCyG6.js";import"./useButton-C20_KlVT.js";import"./loader-circle-DBPStCm4.js";import"./createLucideIcon-BWvRca_2.js";const nr={title:"Design System Package/Tooltip",component:p,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},a={},n={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(d,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(p,{children:[r.jsx(l,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(m,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:u,nearEdge:h}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":h||void 0,children:r.jsx(d,{delay:g,children:r.jsxs(p,{defaultOpen:u,children:[r.jsx(l,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(m,{side:o,align:e,children:"Keyboard and pointer description"})]},String(u))})})}const s={render:()=>r.jsx(d,{children:r.jsxs(p,{children:[r.jsx(l,{render:r.jsx(c,{emphasis:"secondary"}),children:"Oats · 42.5%"}),r.jsx(m,{variant:"card",children:r.jsx("div",{className:"pf-tooltip-story-summary",children:"Oats contribute 4.25 g of the 10 g total."})})]})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    nearEdge: true,
    side: "right"
  }
}`,...t.parameters?.docs?.source},description:{story:"Trigger in the bottom-right corner: the tooltip flips below or beside it and shifts to stay on screen.",...t.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["delay"]
    }
  },
  render: ({
    delay
  }) => <div className="pf-tooltip-story-frame">
      <TooltipProvider delay={delay}>
        {["Bold", "Italic", "Underline", "Link"].map(label => <Tooltip key={label}>
            <TooltipTrigger render={<Button emphasis="secondary" />}>
              {label}
            </TooltipTrigger>
            <TooltipContent>{\`Format as \${label.toLowerCase()}\`}</TooltipContent>
          </Tooltip>)}
      </TooltipProvider>
    </div>
}`,...i.parameters?.docs?.source},description:{story:`A delay group: the first tooltip waits for the delay, then moving to a neighbour opens its
tooltip straight away. Hover across the toolbar to try it.`,...i.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button emphasis="secondary" />}>
          Oats · 42.5%
        </TooltipTrigger>
        <TooltipContent variant="card">
          <div className="pf-tooltip-story-summary">
            Oats contribute 4.25 g of the 10 g total.
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
}`,...s.parameters?.docs?.source},description:{story:"Read-only chart details, with the popup bounded by the available space.",...s.parameters?.docs?.description}}};const pr=["Playground","Open","NearScreenEdge","DelayGroup","ChartSummary"];export{s as ChartSummary,i as DelayGroup,t as NearScreenEdge,n as Open,a as Playground,pr as __namedExportsOrder,nr as default};
