import{L as l}from"./LandingPage-AqTSka8O.js";import"./iframe-B0dnxg95.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CEPx8x9Y.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-dlNF2Vgp.js";import"./useRender-D7GJ-Ukh.js";import"./useRenderElement-Bb3Qg_j3.js";import"./Indicator-DQ5ca-Ri.js";import"./cn-a2cGjBH1.js";import"./Button-BWfApVVf.js";import"./useButton-Djyzxebc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DmjrvSrn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BKrlqUpd.js";import"./createLucideIcon-CrsPa8Pl.js";import"./separator-C_HDh3Ir.js";import"./Separator-Y8spq8z9.js";import"./Typography-2oWwokOi.js";import"./tooltip-CvBHwC9u.js";/* empty css                 */import"./overlay-anchored-_7bkznzq.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-BacZPPfD.js";import"./ReactStore-wKQq4lmZ.js";import"./index-x5Qij0tS.js";import"./index-7SUBgLoJ.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BC1bOfl3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbP3mqPb.js";import"./with-selector-BzqyR66D.js";import"./FloatingRootStore-DAafvjzp.js";import"./useOpenChangeComplete-T9K1huqN.js";import"./useAnimationFrame-Cog-6ru2.js";import"./useOnMount-CcKmkGRr.js";import"./useTimeout-CNDi_50O.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DMaEG2l5.js";import"./store-DWolEDNL.js";import"./useValueAsRef-bldhe-WH.js";import"./useBaseUiId-DjidA0ov.js";import"./safePolygon-Da-1fpXQ.js";import"./useFocus-jHgCngTI.js";import"./usePopupHandleStore-BCK1EQDH.js";import"./FloatingPortalLite-CJ67jbYD.js";import"./usePositioner-BTLGjbJl.js";import"./DirectionContext-Jsf1sgwQ.js";import"./as-child-button-p-UcbVE6.js";import"./overlay-events-BVXS_hWy.js";/* empty css                            */import"./PopoverPopup-Z4xUOAim.js";import"./useTriggerFocusGuards-Bp-V7DZO.js";import"./useOpenInteractionType-BpxN-5Wa.js";import"./useValueChanged-B6lujmvI.js";import"./inertValue-B4clGGSY.js";import"./useTriggerSwitchTransition-B1gI4X4v.js";import"./useAnchoredPopupScrollLock-qCuLuYiD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-U2Wp2pKe.js";import"./PreviewCardPopup-DabrEIT4.js";import"./use-group-length-B_8g1a2F.js";import"./useTranslation-B8zoky_E.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};const Ot=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,Ot as __namedExportsOrder,kt as default};
