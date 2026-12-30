import{L as l}from"./LandingPage-B87cxYJZ.js";import"./iframe-BHP41e6Z.js";import"./preload-helper-PPVm8Dsz.js";import"./button-LRJUmEUW.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BRNFGvdB.js";import"./useRender-D7hYff43.js";import"./useRenderElement-BpDgQ2Ct.js";import"./Indicator-B_UcDw1E.js";import"./cn-a2cGjBH1.js";import"./Button-vTUaWnex.js";import"./useButton-DV9aMcys.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-OFL4-4-s.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C5j9RVd8.js";import"./createLucideIcon-DVLYCS-m.js";import"./separator-CZq4Uz1j.js";import"./Separator-CzBEOb5x.js";import"./Typography-CjtGkuDV.js";import"./tooltip-i1IFCH80.js";/* empty css                 */import"./overlay-anchored-D7u10RiG.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-BYFbn248.js";import"./ReactStore-BxdygR9F.js";import"./index-C7lxcL3y.js";import"./index-zTfvWsNk.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DPD_SZyP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BlbJFP6v.js";import"./with-selector-DAVCF3wE.js";import"./FloatingRootStore-B8_0QEkD.js";import"./useOpenChangeComplete-Db237hn9.js";import"./useAnimationFrame-duA6_gl2.js";import"./useOnMount-BPukspc2.js";import"./useTimeout-lsrBBn2g.js";import"./useTransitionStatus-DoBypzlx.js";import"./store-CTAsYmxU.js";import"./useValueAsRef-BAFhnrpM.js";import"./useBaseUiId-DlZ0oH-V.js";import"./safePolygon-BaUWnel2.js";import"./useFocus-CZMsIGdv.js";import"./usePopupHandleStore-I9IdUk0t.js";import"./FloatingPortalLite-DJKjsgbt.js";import"./usePositioner-BDZA-iD8.js";import"./DirectionContext-BnpjiFtX.js";import"./as-child-button-CLsK-U5q.js";import"./overlay-events-Cy2SnAsb.js";/* empty css                            */import"./PopoverPopup-C02huV2e.js";import"./useTriggerFocusGuards-Cc0hbdua.js";import"./useOpenInteractionType-CUgRgRuV.js";import"./useValueChanged-ggE05IY-.js";import"./inertValue-C8F4Kya6.js";import"./useTriggerSwitchTransition-C2KFThx1.js";import"./useAnchoredPopupScrollLock-Dvj0biuW.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CZTcGbMr.js";import"./PreviewCardPopup-D5fBhAnq.js";import"./use-group-length-fM8tyUXi.js";import"./useTranslation-B0myCxu-.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Open local example"
    }));
    await expect(args.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1);
    await expect(c.getByRole("button", {
      name: "Unavailable example"
    })).toBeDisabled();
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    actionButtons: undefined
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Develop and compare a complete collection of product concepts",
    description: "This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const kt=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,kt as __namedExportsOrder,Ct as default};
