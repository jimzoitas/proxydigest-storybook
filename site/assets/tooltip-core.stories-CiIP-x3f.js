import{j as t}from"./iframe-snrmB4nh.js";/* empty css                      */import{T as e}from"./tooltip-core-D_oZd4IM.js";import{B as o}from"./button-DqK0lhm2.js";import{c as T}from"./tooltip-B5fO3Ezj.js";import{I as B}from"./info-QRzuqcrT.js";import{C as j}from"./circle-question-mark-BaLhFe0i.js";import{T as v}from"./triangle-alert-C5OEueJ4.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CyUd_LR4.js";import"./useRender-oz-3--eE.js";import"./useRenderElement-BMqBeobL.js";import"./Indicator-oosZYB5g.js";import"./cn-a2cGjBH1.js";import"./Button-D4un3TI7.js";import"./useButton-DmX1Tacp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BFc0fVzT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DayO175s.js";import"./createLucideIcon-DuQp4mt0.js";/* empty css                 */import"./overlay-anchored-T5MBsLUs.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-C5_60GmH.js";import"./ReactStore-CoYVv9W-.js";import"./index-CRwRjB5t.js";import"./index-BoHotjR1.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DZjOfIx7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-vjcbC3Vq.js";import"./with-selector-D4gKcW_y.js";import"./FloatingRootStore-ev8v7zzF.js";import"./useOpenChangeComplete-8_2FpptF.js";import"./useAnimationFrame-D51Dap7G.js";import"./useOnMount-DDNdZcNC.js";import"./useTimeout-BBQymEmj.js";import"./useTransitionStatus-BVZuZOle.js";import"./store-CTYNcLWf.js";import"./useValueAsRef-xzBFxz3Q.js";import"./useBaseUiId-DGqih4xV.js";import"./safePolygon-D1J0rEKB.js";import"./useFocus-BmOpTAs9.js";import"./usePopupHandleStore-D53L32OC.js";import"./FloatingPortalLite-DTH5wfu0.js";import"./usePositioner-BiH-K8TK.js";import"./DirectionContext-DfNlpfU_.js";import"./as-child-button-CMqh-22x.js";import"./overlay-events-kmsJrsmx.js";/* empty css                            */import"./PopoverPopup-CLaAloVf.js";import"./useTriggerFocusGuards-bRWcsg0W.js";import"./useOpenInteractionType-Djpn7YY9.js";import"./useValueChanged-B-WYrg0W.js";import"./inertValue-CcXPAfmw.js";import"./useTriggerSwitchTransition-raJ-L0-N.js";import"./useAnchoredPopupScrollLock-DC-M0TC3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CANSYYyI.js";import"./PreviewCardPopup-BTMwitND.js";import"./use-group-length-DfMnM0fO.js";const wt={title:"Components/Feedback/Tooltip Wrapper",id:"proxy-reusables-tooltipcore",component:e,decorators:[x=>t.jsx(T,{delayDuration:200,children:t.jsx(x,{})})],parameters:{layout:"centered"},tags:["autodocs"],argTypes:{disabled:{control:"boolean",description:"When true, the tooltip will never open"},side:{control:"select",options:["top","right","bottom","left"],description:"The preferred side of the trigger to render against"},sideOffset:{control:"number",description:"The distance in pixels from the trigger"},content:{description:"The content to display in the tooltip"}}},r={args:{trigger:t.jsx(o,{children:"Hover me"}),content:"This is a helpful tooltip!",side:"top"}},n={args:{children:t.jsx(o,{variant:"outline",children:"Hover for info"}),content:"You can pass children instead of trigger prop",side:"top"}},i={args:{trigger:t.jsx(o,{children:"Top"}),content:"Tooltip appears on top",side:"top"}},s={args:{trigger:t.jsx(o,{children:"Right"}),content:"Tooltip appears on the right",side:"right"}},a={args:{trigger:t.jsx(o,{children:"Bottom"}),content:"Tooltip appears below",side:"bottom"}},p={args:{trigger:t.jsx(o,{children:"Left"}),content:"Tooltip appears on the left",side:"left"}},c={args:{trigger:t.jsx(o,{size:"icon",variant:"ghost",children:t.jsx(B,{className:"pf-story-icon"})}),content:"Additional information about this feature",side:"top"}},m={args:{trigger:t.jsx(o,{size:"icon",variant:"outline",children:t.jsx(j,{className:"pf-story-icon"})}),content:"Click for help documentation",side:"right"}},l={args:{trigger:t.jsx(o,{size:"icon",variant:"destructive",children:t.jsx(v,{className:"pf-story-icon"})}),content:"Warning: This action cannot be undone",side:"bottom"}},d={args:{trigger:t.jsx(o,{children:"Hover me (disabled tooltip)"}),content:"You should not see this",disabled:!0}},g={args:{trigger:t.jsx(o,{variant:"secondary",children:"Rich Content"}),content:t.jsxs("div",{className:"pf-story-compact-stack",children:[t.jsx("p",{className:"pf-story-heading-weight",children:"Tooltip Title"}),t.jsxs("p",{className:"pf-story-body",children:["Tooltips can contain ",t.jsx("strong",{children:"rich content"})," including:"]}),t.jsxs("ul",{className:"pf-story-tooltip-core-instructions",children:[t.jsx("li",{children:"Multiple paragraphs"}),t.jsx("li",{children:"Formatted text"}),t.jsx("li",{children:"Lists and more"})]})]}),side:"top"}},u={args:{trigger:t.jsx(o,{children:"Large Offset"}),content:"This tooltip has a custom offset of 20px",side:"top",sideOffset:20}},h={args:{trigger:t.jsx("span",{className:"pf-story-tooltip-core-help-anchor",children:"Hover over this text"}),content:"Tooltips work on any element, not just buttons!",side:"top"}},f={args:{trigger:t.jsx(o,{children:"Top"}),content:"Top position",side:"top"},render:()=>t.jsxs("div",{className:"pf-story-tooltip-core-comparison",children:[t.jsx(e,{trigger:t.jsx(o,{children:"Top"}),content:"Top position",side:"top"}),t.jsxs("div",{className:"pf-story-tooltip-core-placements",children:[t.jsx(e,{trigger:t.jsx(o,{children:"Left"}),content:"Left position",side:"left"}),t.jsx(e,{trigger:t.jsx(o,{children:"Right"}),content:"Right position",side:"right"})]}),t.jsx(e,{trigger:t.jsx(o,{children:"Bottom"}),content:"Bottom position",side:"bottom"})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Hover me</Button>,
    content: "This is a helpful tooltip!",
    side: "top"
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    children: <Button variant="outline">Hover for info</Button>,
    content: "You can pass children instead of trigger prop",
    side: "top"
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Top</Button>,
    content: "Tooltip appears on top",
    side: "top"
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Right</Button>,
    content: "Tooltip appears on the right",
    side: "right"
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Bottom</Button>,
    content: "Tooltip appears below",
    side: "bottom"
  }
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Left</Button>,
    content: "Tooltip appears on the left",
    side: "left"
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button size="icon" variant="ghost">
        <Info className="pf-story-icon" />
      </Button>,
    content: "Additional information about this feature",
    side: "top"
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button size="icon" variant="outline">
        <HelpCircle className="pf-story-icon" />
      </Button>,
    content: "Click for help documentation",
    side: "right"
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button size="icon" variant="destructive">
        <AlertTriangle className="pf-story-icon" />
      </Button>,
    content: "Warning: This action cannot be undone",
    side: "bottom"
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Hover me (disabled tooltip)</Button>,
    content: "You should not see this",
    disabled: true
  }
}`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button variant="secondary">Rich Content</Button>,
    content: <div className="pf-story-compact-stack">
        <p className="pf-story-heading-weight">Tooltip Title</p>
        <p className="pf-story-body">
          Tooltips can contain <strong>rich content</strong> including:
        </p>
        <ul className="pf-story-tooltip-core-instructions">
          <li>Multiple paragraphs</li>
          <li>Formatted text</li>
          <li>Lists and more</li>
        </ul>
      </div>,
    side: "top"
  }
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Large Offset</Button>,
    content: "This tooltip has a custom offset of 20px",
    side: "top",
    sideOffset: 20
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <span className="pf-story-tooltip-core-help-anchor">Hover over this text</span>,
    content: "Tooltips work on any element, not just buttons!",
    side: "top"
  }
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: <Button>Top</Button>,
    content: "Top position",
    side: "top"
  },
  render: () => <div className="pf-story-tooltip-core-comparison">
      <TooltipCore trigger={<Button>Top</Button>} content="Top position" side="top" />
      <div className="pf-story-tooltip-core-placements">
        <TooltipCore trigger={<Button>Left</Button>} content="Left position" side="left" />
        <TooltipCore trigger={<Button>Right</Button>} content="Right position" side="right" />
      </div>
      <TooltipCore trigger={<Button>Bottom</Button>} content="Bottom position" side="bottom" />
    </div>
}`,...f.parameters?.docs?.source}}};const zt=["Default","WithChildren","PositionTop","PositionRight","PositionBottom","PositionLeft","WithInfoIcon","WithHelpIcon","WithWarningIcon","Disabled","RichContent","CustomOffset","OnTextElement","AllPositions"];export{f as AllPositions,u as CustomOffset,r as Default,d as Disabled,h as OnTextElement,a as PositionBottom,p as PositionLeft,s as PositionRight,i as PositionTop,g as RichContent,n as WithChildren,m as WithHelpIcon,c as WithInfoIcon,l as WithWarningIcon,zt as __namedExportsOrder,wt as default};
