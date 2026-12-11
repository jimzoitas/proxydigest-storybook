import{j as t,r as p}from"./iframe-Sl9476fi.js";/* empty css                      */import{B as h}from"./button-B24zqb9a.js";import{C as d}from"./CollapsibleCard-cZ8CGsm_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DImzEioU.js";import"./useRender-DUuI_Ni7.js";import"./useRenderElement-iv3Q1r-a.js";import"./Indicator-kGl4Exg2.js";import"./cn-a2cGjBH1.js";import"./Button-hFmAV1bL.js";import"./useButton-CZCHCmN7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CGYThbgP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BTc7HcIg.js";import"./createLucideIcon-csgJm7aA.js";import"./Typography-CAZ04hh4.js";import"./tooltip-Bpyxjhh6.js";/* empty css                 */import"./overlay-anchored-C-JsXkOG.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-DU5QkViz.js";import"./ReactStore-SnKmFjS4.js";import"./index-DVjkwZ4X.js";import"./index-BEXdnYXz.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B9pCebBR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CGOeHwKr.js";import"./with-selector-DGzTtunV.js";import"./FloatingRootStore-CtjfhZcI.js";import"./useOpenChangeComplete-BZ6dLph7.js";import"./useAnimationFrame-B9gPQ5y8.js";import"./useOnMount-CAwUTtqz.js";import"./useTimeout-DUX0OJzL.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DKCQbbjj.js";import"./store-CC9ZXDn6.js";import"./useValueAsRef-CPUJB09u.js";import"./useBaseUiId-BxhNJ_sG.js";import"./safePolygon-DRzr7PIX.js";import"./useFocus-Ci1pRaMB.js";import"./usePopupHandleStore-Ci7fu452.js";import"./FloatingPortalLite-DZ_Bg_XR.js";import"./usePositioner-BbABe8oX.js";import"./DirectionContext-CwW_PyxB.js";import"./as-child-button-BKUn6EJw.js";import"./overlay-events-DX0noCzG.js";/* empty css                            */import"./PopoverPopup-B3TLphEr.js";import"./useTriggerFocusGuards-PrOldCol.js";import"./useOpenInteractionType-BgqBYdhZ.js";import"./useValueChanged-BbeQgevO.js";import"./inertValue-CwZijkGi.js";import"./useTriggerSwitchTransition-CkVSMAoa.js";import"./useAnchoredPopupScrollLock-D1DMd1Va.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Cdlxx5gu.js";import"./PreviewCardPopup-BuzQIZnm.js";import"./use-group-length-Bp4KG1-y.js";import"./useTranslation-l_eHui49.js";import"./chevron-down-DcEMTeIS.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
