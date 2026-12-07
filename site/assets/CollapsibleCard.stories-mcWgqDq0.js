import{j as t,r as p}from"./iframe-Bz6VlTM5.js";/* empty css                      */import{B as h}from"./button-B9YEzHJm.js";import{C as d}from"./CollapsibleCard-D_DymdAT.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CdP0RMwC.js";import"./useRender-zLFmNrWK.js";import"./useRenderElement-Yh9uWtZ9.js";import"./Indicator-Cex1T2pU.js";import"./cn-a2cGjBH1.js";import"./Button-BfQYqWB6.js";import"./useButton-nhuOPtwu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DAlU-S0Q.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CPF5cslY.js";import"./createLucideIcon-DN0Yxi88.js";import"./Typography-CjyXmGN1.js";import"./tooltip-HTSWsHjh.js";/* empty css                 */import"./overlay-anchored-DHj41YCi.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-DqNYgQaf.js";import"./ReactStore-BUKPsTo1.js";import"./index-PnPoBRIJ.js";import"./index-_Lk4XSE6.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-d5lZahW3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DsgDuWnD.js";import"./with-selector-gJhQv1uF.js";import"./FloatingRootStore-B2b5Pyj6.js";import"./useOpenChangeComplete-18IiYclP.js";import"./useAnimationFrame-DK-Smtxy.js";import"./useOnMount-B85C_1At.js";import"./useTimeout-C7YPw5U4.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C4Jd5KEd.js";import"./store-DZNZGoWn.js";import"./useValueAsRef-D-jY4A0m.js";import"./useBaseUiId-BWkuU6wJ.js";import"./safePolygon-DcZIKZUS.js";import"./useFocus-DoCP1WuT.js";import"./usePopupHandleStore-DwQ0Z6Kc.js";import"./FloatingPortalLite-IHfpEk45.js";import"./usePositioner-Ca0N6_TK.js";import"./DirectionContext-BXN5c0tO.js";import"./as-child-button-Dvla2ENN.js";import"./overlay-events-BpRK8F7I.js";/* empty css                            */import"./PopoverPopup-C3SJyr95.js";import"./useTriggerFocusGuards-D7RumUNF.js";import"./useOpenInteractionType-BhgnAg5V.js";import"./useValueChanged-rAtkSAaR.js";import"./inertValue-Di7kVbMR.js";import"./useTriggerSwitchTransition-imVXOgNG.js";import"./useAnchoredPopupScrollLock-DRIWyp0M.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BqMbBCT4.js";import"./PreviewCardPopup-CkgAdgkG.js";import"./use-group-length-D8XQcU5e.js";import"./useTranslation-Cth2MGVf.js";import"./chevron-down-DuoznYhq.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
