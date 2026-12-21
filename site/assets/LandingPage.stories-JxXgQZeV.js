import{L as l}from"./LandingPage-BkT4r3Pq.js";import"./iframe-DgB6_TQn.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Di__WzA_.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B-a1lyxB.js";import"./useRender-puqXFuZz.js";import"./useRenderElement-L_-yD4f7.js";import"./Indicator-CknyrcL2.js";import"./cn-a2cGjBH1.js";import"./Button-CeAO5RHw.js";import"./useButton-CMZIgM82.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dc0UGiSO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DW3M_S2k.js";import"./createLucideIcon-CtGtz6aO.js";import"./separator-Cy-BLcQW.js";import"./Separator-M6CQoVNw.js";import"./Typography-Dxq6I5BE.js";import"./tooltip-D1wMXNpW.js";/* empty css                 */import"./overlay-anchored-BFI41QQi.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-nxcAsF1S.js";import"./ReactStore-SLjl9BE6.js";import"./index-DK8n_Vxq.js";import"./index-Pet-nxD3.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cw7sl8gW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CSF73IXJ.js";import"./with-selector-BNsFD6wy.js";import"./FloatingRootStore-Djryj_2k.js";import"./useOpenChangeComplete-BVDd5HP9.js";import"./useAnimationFrame-SQxk_Z1v.js";import"./useOnMount-BgM4xoak.js";import"./useTimeout-DppTVTR8.js";import"./useTransitionStatus-CLHSlF_w.js";import"./store-Er4ncidu.js";import"./useValueAsRef-3Oslc7er.js";import"./useBaseUiId-3pqkkew4.js";import"./safePolygon-fv21I3f9.js";import"./useFocus-f93FTCpx.js";import"./usePopupHandleStore-Cqg31e2n.js";import"./FloatingPortalLite-DgVVKKJJ.js";import"./usePositioner-BEY3sxSO.js";import"./DirectionContext-35IpxPxF.js";import"./as-child-button-BYyan-IG.js";import"./overlay-events-DUu59deQ.js";/* empty css                            */import"./PopoverPopup-DqC6X8Z3.js";import"./useTriggerFocusGuards-Dgxd4b-R.js";import"./useOpenInteractionType-D1pORXKQ.js";import"./useValueChanged-X3I7t8G5.js";import"./inertValue-DgcyocPg.js";import"./useTriggerSwitchTransition-Bs4Y7QFx.js";import"./useAnchoredPopupScrollLock-CV6L1F3n.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B1wa5CWY.js";import"./PreviewCardPopup-CijEOUFz.js";import"./use-group-length-VSFPvlKD.js";import"./useTranslation-BJFojVGK.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
