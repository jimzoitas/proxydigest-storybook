import{j as t,r as p}from"./iframe-CABWBNJJ.js";/* empty css                      */import{B as h}from"./button-BT0Sf77v.js";import{C as d}from"./CollapsibleCard-C0xZiqFE.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B2ruP9xr.js";import"./useRender-DJrrL-5Q.js";import"./useRenderElement-B4OUdIAd.js";import"./Indicator-odCtiW4a.js";import"./cn-a2cGjBH1.js";import"./Button-CypmfD5F.js";import"./useButton-Cb1o8_Us.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-dXb7s1qA.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BuUaE-Oh.js";import"./createLucideIcon-nHkx2WRH.js";import"./Typography-B8m1368R.js";import"./tooltip-DTJ5Wh-k.js";/* empty css                 */import"./overlay-anchored-EosJ39G6.js";import"./numeric-defaults-BeRM348_.js";import"./TooltipProvider-azsvAueC.js";import"./ReactStore-ayxdL-Ve.js";import"./index-KTtcrzNB.js";import"./index-BnU8ud0Z.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-2RxhZprM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-TMGfJJei.js";import"./with-selector-C5gg8U4X.js";import"./FloatingRootStore-CCFuTK-2.js";import"./useOpenChangeComplete-Bnkl3SnV.js";import"./useAnimationFrame-D3a1iALx.js";import"./useOnMount-BKDzpr95.js";import"./useTimeout-ConwCPK_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-ptGkVPVl.js";import"./store-B37ooUgI.js";import"./useValueAsRef-Cu0fAGb3.js";import"./useBaseUiId-CL3npbao.js";import"./safePolygon-Bql6VONy.js";import"./useFocus-DezC0KW5.js";import"./usePopupHandleStore-BDBRqwV5.js";import"./FloatingPortalLite-C4OzAQoG.js";import"./usePositioner-DbmJSybA.js";import"./DirectionContext-BGE9Fqoj.js";import"./as-child-button-BNuOYrUJ.js";import"./overlay-events-BA1i3sO6.js";/* empty css                            */import"./PopoverPopup-Ca_bpIpy.js";import"./useTriggerFocusGuards-Bsup6K4y.js";import"./useOpenInteractionType-Dli4jmBN.js";import"./useValueChanged-cvcAyhTZ.js";import"./inertValue-BMJ9cE67.js";import"./useTriggerSwitchTransition-J7ddkVaA.js";import"./useAnchoredPopupScrollLock-Nl86_n2g.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BCePEJgz.js";import"./PreviewCardPopup-DTdCbkwW.js";import"./use-group-length-B94Y-UJ8.js";import"./useTranslation-C9Jk6SVR.js";import"./chevron-down-0ZtTINus.js";const{expect:c,userEvent:m,within:b}=__STORYBOOK_MODULE_TEST__;function v(e){const[o,u]=p.useState(e.open??!0),[f,y]=p.useState("No header action yet.");return p.useEffect(()=>u(e.open??!0),[e.open]),t.jsxs("div",{className:"pf-story-collapsible-card-preview",children:[t.jsx(d,{...e,open:o,onOpenChange:g=>{u(g),e.onOpenChange?.(g)},actions:t.jsx(h,{variant:"outline",size:"sm",onClick:()=>y("Header action selected."),children:"Add item"})}),t.jsxs("p",{role:"status",className:"pf-story-note",children:[f," Body is"," ",e.collapsible===!1||o?"visible":"hidden","."]})]})}const _e={title:"Components/Surfaces/Collapsible Card",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Card shell with a title or custom React node, independent header actions, and optional collapsed body. open/onOpenChange makes it controlled; defaultOpen initializes the uncontrolled form. collapsible=false keeps the body visible regardless of open. The disclosure uses the shared Button outline variant, canonical small size and iconOnly square shape; only chevron rotation is owned by the card. This page uses the real shell and keeps header actions distinct from its toggle."}}},args:{title:"Formula details",collapsible:!0,open:!0,toggleAriaLabel:"Toggle formula details",children:t.jsx("div",{className:"pf-story-section-content",children:"Ingredients and specifications appear in the body."})},argTypes:{title:{control:"text"},open:{control:"boolean"},collapsible:{control:"boolean"},toggleAriaLabel:{control:"text"},children:{control:!1},actions:{control:!1},defaultOpen:{control:!1},onOpenChange:{action:"open changed"}},render:e=>t.jsx(v,{...e})},a={},r={args:{open:!1}},n={args:{collapsible:!1,open:!1}},s={args:{title:t.jsxs("div",{children:[t.jsx("strong",{children:"Specification"}),t.jsx("p",{className:"pf-story-note",children:"Custom header content"})]})},argTypes:{title:{control:!1}}},i={render:e=>t.jsx(d,{...e,open:void 0,defaultOpen:!1})},l={play:async({canvasElement:e})=>{const o=b(e);await m.click(o.getByRole("button",{name:"Add item"})),await c(o.getByRole("status")).toHaveTextContent("Header action selected. Body is visible."),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.queryByText("Ingredients and specifications appear in the body.")).toBeNull(),await m.click(o.getByRole("button",{name:"Toggle formula details"})),await c(o.getByText("Ingredients and specifications appear in the body.")).toBeVisible()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
