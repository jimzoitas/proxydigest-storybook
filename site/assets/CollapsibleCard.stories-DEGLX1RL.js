import{j as t,r as p}from"./iframe-zfeMCeQO.js";/* empty css                      */import{B as h}from"./button-CzpKqr-9.js";import{C as d}from"./CollapsibleCard-DN03OBFl.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C00xcRTG.js";import"./useRender-DSUT71JG.js";import"./useRenderElement-B6WIWWUA.js";import"./Indicator-CP6GSsak.js";import"./cn-a2cGjBH1.js";import"./Button-Ds7GrcJ-.js";import"./useButton-CaWK90hu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-lsIT1VoJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DIB4jhkl.js";import"./createLucideIcon-LTe-CWuo.js";import"./Typography-Bun2mxUR.js";import"./tooltip-Dflf70jy.js";/* empty css                 */import"./overlay-anchored-DiiZpOFy.js";import"./numeric-defaults-ob1_9KxY.js";import"./TooltipProvider-DiRZMaQ0.js";import"./ReactStore-CINsi6-p.js";import"./index-DQ7cSNtn.js";import"./index-DgfIOGks.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B5PhrFQh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DcJZltjV.js";import"./with-selector-C6bsjJA2.js";import"./FloatingRootStore-DAwZeNL5.js";import"./useOpenChangeComplete-C7-6S9NG.js";import"./useAnimationFrame-C2KrDMnx.js";import"./useOnMount-CDOjrfi0.js";import"./useTimeout-DBmYEyHS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DV1Gu-C7.js";import"./store-D8pH9lMn.js";import"./useValueAsRef-75i4NIWf.js";import"./useBaseUiId-0ZuXUbBo.js";import"./safePolygon-aKhQaV3J.js";import"./useFocus-Csm6JID8.js";import"./usePopupHandleStore-DNWHSuEt.js";import"./FloatingPortalLite-Ch97PvFl.js";import"./usePositioner-Df7FwWqt.js";import"./DirectionContext-BPYVrXcp.js";import"./as-child-button-DZaFIqKt.js";import"./overlay-events-DgOnciFZ.js";/* empty css                            */import"./PopoverPopup-BGSPjDzV.js";import"./useTriggerFocusGuards-DLTN-O4E.js";import"./useOpenInteractionType-r3akDqz5.js";import"./useValueChanged-Cgv0m62H.js";import"./inertValue-C3XFVP4-.js";import"./useTriggerSwitchTransition-D31aLGWX.js";import"./useAnchoredPopupScrollLock-S9Fja9QF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BKHwi59G.js";import"./PreviewCardPopup-BJfITki9.js";import"./use-group-length-A2vxOMeF.js";import"./useTranslation-u_CTluFY.js";import"./chevron-down-CgpqBulm.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
