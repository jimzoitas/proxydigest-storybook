import{j as t,r as p}from"./iframe-CC4xfohG.js";/* empty css                      */import{B as h}from"./button-BC_jZxHf.js";import{C as d}from"./CollapsibleCard-CmNIG6z8.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DXOaRdON.js";import"./useRender-1KxjkAnE.js";import"./useRenderElement-BTdmyhq1.js";import"./Indicator-DSb2X4Bo.js";import"./cn-a2cGjBH1.js";import"./Button-CMmkNoZh.js";import"./useButton-Dw8X9zKd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9ajZI-5L.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CcnsheQS.js";import"./createLucideIcon-CUqdYjQb.js";import"./Typography-Cz11ryDM.js";import"./tooltip-CitJbpEs.js";/* empty css                 */import"./overlay-anchored-BGRJNjja.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-DlVUhOlo.js";import"./ReactStore-DVqt8icx.js";import"./index-C4lG6a2W.js";import"./index-uttTCJnH.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bi7F3qgA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-B9VHqPon.js";import"./with-selector-DyxRs6m3.js";import"./FloatingRootStore-CZAmufsi.js";import"./useOpenChangeComplete-BYymFVSQ.js";import"./useAnimationFrame-CjjaNLBO.js";import"./useOnMount-B9tgddWb.js";import"./useTimeout-DlfsRdaP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DttD-Ajk.js";import"./store-DsP28VA9.js";import"./useValueAsRef-BSn1UjNr.js";import"./useBaseUiId-DAqsHjBI.js";import"./safePolygon-Bnc0K67E.js";import"./useFocus-BXx8PWBV.js";import"./usePopupHandleStore-BdoqzKKB.js";import"./FloatingPortalLite-YQS5g8ig.js";import"./usePositioner-bVtniPRO.js";import"./DirectionContext-51BaePZU.js";import"./as-child-button-CRSb1gvM.js";import"./overlay-events-BHyEzgiZ.js";/* empty css                            */import"./PopoverPopup-JTTTBomT.js";import"./useTriggerFocusGuards-BJF2DLUD.js";import"./useOpenInteractionType-D16Djopo.js";import"./useValueChanged-B8t_zLF8.js";import"./inertValue-Dt1uCQPP.js";import"./useTriggerSwitchTransition-C6NColXc.js";import"./useAnchoredPopupScrollLock-B9bQw3tA.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DcIy_tKr.js";import"./PreviewCardPopup-CnUsBHln.js";import"./use-group-length-8RtZHRrw.js";import"./useTranslation-fcQqTp9y.js";import"./chevron-down-sWeZ9LZl.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
