import{j as t,r as p}from"./iframe-Dy0HJEfK.js";/* empty css                      */import{B as h}from"./button-BNSY50JF.js";import{C as d}from"./CollapsibleCard-BE_oamj_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BkrVtX9R.js";import"./useRender-Dp2HFBDv.js";import"./useRenderElement-B0MWwh5Y.js";import"./Indicator-D2BynkaA.js";import"./cn-a2cGjBH1.js";import"./Button-CG_v3aXx.js";import"./useButton-CLHA4EzI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D04SNEy9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cj78KrYB.js";import"./createLucideIcon-BdSMfhIF.js";import"./Typography-DFI6U7o5.js";import"./tooltip-DVBQkWqh.js";/* empty css                 */import"./overlay-anchored-CY3a1TQF.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-BfEqdejl.js";import"./ReactStore-DETg7Riq.js";import"./index-t8yarmUK.js";import"./index-COZFvgRz.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-ClNXJpRT.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DWk8koQ4.js";import"./with-selector-DthGAVoj.js";import"./FloatingRootStore-DGfnr8vB.js";import"./useOpenChangeComplete-CFy-A2Jf.js";import"./useAnimationFrame-C8y0bZVs.js";import"./useOnMount-DuQyQp5Q.js";import"./useTimeout-DsX1w8tw.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DPT6hmZ8.js";import"./store-BhFhvF61.js";import"./useValueAsRef-CsaJrdyT.js";import"./useBaseUiId-D29YLuz9.js";import"./safePolygon-Bsae66-r.js";import"./useFocus-DXHG88Kp.js";import"./usePopupHandleStore-BmwKwgXs.js";import"./FloatingPortalLite-Cix6Rrpj.js";import"./usePositioner-Bnuqqu42.js";import"./DirectionContext-DBQ4fUTE.js";import"./as-child-button-DDU8MfJP.js";import"./overlay-events-BrH1c_i9.js";/* empty css                            */import"./PopoverPopup-Cw1CIkMC.js";import"./useTriggerFocusGuards-Dc-8dlNY.js";import"./useOpenInteractionType-FMfe129J.js";import"./useValueChanged-D2jE_97s.js";import"./inertValue-J4x5TwRb.js";import"./useTriggerSwitchTransition-CY4YOdfe.js";import"./useAnchoredPopupScrollLock-BgUWTsI2.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C-pyS153.js";import"./PreviewCardPopup-CfJXVwyq.js";import"./use-group-length-CGP5YPBf.js";import"./useTranslation-BNIfAXyl.js";import"./chevron-down-Djpa4UD-.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    collapsible: false,
    open: false
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: <div>
        <strong>Specification</strong>
        <p className="pf-story-note">Custom header content</p>
      </div>
  },
  argTypes: {
    title: {
      control: false
    }
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <CollapsibleCard {...args} open={undefined} defaultOpen={false} />
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Add item"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Header action selected. Body is visible.");
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle formula details"
    }));
    await expect(canvas.queryByText("Ingredients and specifications appear in the body.")).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "Toggle formula details"
    }));
    await expect(canvas.getByText("Ingredients and specifications appear in the body.")).toBeVisible();
  }
}`,...l.parameters?.docs?.source}}};const He=["Playground","InitiallyCollapsed","StaticCard","CustomHeader","Uncontrolled","IndependentActions"];export{s as CustomHeader,l as IndependentActions,r as InitiallyCollapsed,a as Playground,n as StaticCard,i as Uncontrolled,He as __namedExportsOrder,_e as default};
