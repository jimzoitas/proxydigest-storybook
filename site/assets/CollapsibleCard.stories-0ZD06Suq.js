import{j as t,r as p}from"./iframe-BhTdOXay.js";/* empty css                      */import{B as h}from"./button-DuGA3wcP.js";import{C as d}from"./CollapsibleCard-Bt6irtmr.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Gb0_Ysq7.js";import"./useRender-DPFrHNgR.js";import"./useRenderElement-Bt62cZ9x.js";import"./Indicator-l3FsVQrG.js";import"./cn-a2cGjBH1.js";import"./Button-DBTuoguq.js";import"./useButton-Ca47kTRb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C9zIA7pC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-D6PdVabT.js";import"./createLucideIcon-CNLlmQGS.js";import"./Typography-CQw1YMjs.js";import"./tooltip-DC39MKgM.js";/* empty css                 */import"./overlay-anchored-CtUdkUUv.js";import"./numeric-defaults-ob1_9KxY.js";import"./TooltipProvider-DQ-pHRUR.js";import"./ReactStore-Cw2VHcQt.js";import"./index-DzfwPJdV.js";import"./index-CMlDtfUH.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C80QYobX.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BVEqcn9x.js";import"./with-selector-DG45o2oZ.js";import"./FloatingRootStore-Ck48OMQw.js";import"./useOpenChangeComplete-BRYPtP3k.js";import"./useAnimationFrame-Pw_rBXOU.js";import"./useOnMount-DhxQIUvQ.js";import"./useTimeout-Z6fnq025.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DYy0cioq.js";import"./store-CNSgobkO.js";import"./useValueAsRef-CdE3VXAA.js";import"./useBaseUiId-EgZJ7mry.js";import"./safePolygon-2Cu5j1ul.js";import"./useFocus-C9mmEl9c.js";import"./usePopupHandleStore-CSpJo-8r.js";import"./FloatingPortalLite-DuWOgxci.js";import"./usePositioner-1uiI30TG.js";import"./DirectionContext-D4PhCBTN.js";import"./as-child-button-C44jYA9O.js";import"./overlay-events-DrIHnH8Q.js";/* empty css                            */import"./PopoverPopup-B8XpuQnB.js";import"./useTriggerFocusGuards-DGynlWKy.js";import"./useOpenInteractionType-DDMTQ3rG.js";import"./useValueChanged-DSZJ1gQS.js";import"./inertValue-DlDoBd2B.js";import"./useTriggerSwitchTransition-CHiA9Y2f.js";import"./useAnchoredPopupScrollLock-CoKh4zCa.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CQSg6Siy.js";import"./PreviewCardPopup-QVdFsUyU.js";import"./use-group-length-yAXaiClf.js";import"./useTranslation-DI67iuQz.js";import"./chevron-down-CbkasQi6.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
