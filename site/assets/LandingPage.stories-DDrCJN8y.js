import{L as l}from"./LandingPage-BlAY0S-3.js";import"./iframe-Ya_vcUmk.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DGKf1C2C.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Buh2YKil.js";import"./useRender-C3DGzulm.js";import"./useRenderElement-C-I9Z3tt.js";import"./Indicator-CMHb8mzL.js";import"./cn-a2cGjBH1.js";import"./Button-DtVf97-m.js";import"./useButton-Dv6u1Fp5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect--R5XHbDZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DgamICjz.js";import"./createLucideIcon-CWjHGvYt.js";import"./separator-Bbj11lRA.js";import"./Separator-CmTTpkHc.js";import"./Typography-BaoWkzCP.js";import"./tooltip-CZV4RVLH.js";/* empty css                 */import"./overlay-anchored-D87Y21OH.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-MeZ-ae_L.js";import"./ReactStore-BhpIo3Sj.js";import"./index-DjOr2QdZ.js";import"./index-Dgvhklnp.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DOEiWc_O.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-N3Mmt8A9.js";import"./with-selector-msyGDUf0.js";import"./FloatingRootStore-Bas10pgL.js";import"./useOpenChangeComplete-D7RLND33.js";import"./useAnimationFrame-ndeDWlh5.js";import"./useOnMount-UicvDORD.js";import"./useTimeout-DM3I7ecW.js";import"./useTransitionStatus-DfuGUkj1.js";import"./store-BC6xTmIc.js";import"./useValueAsRef-DeD2djN5.js";import"./useBaseUiId-DGLyPiXd.js";import"./safePolygon-By6qnFDQ.js";import"./useFocus-BdDb0Cw5.js";import"./usePopupHandleStore-1-wFQ6yE.js";import"./FloatingPortalLite-D2Yr6Wnj.js";import"./usePositioner-xZvSqoj0.js";import"./DirectionContext-CPrT62Ys.js";import"./as-child-button-BzRLObsk.js";import"./overlay-events-CFBoShue.js";/* empty css                            */import"./PopoverPopup-2j-B1yfz.js";import"./useTriggerFocusGuards-0eYP0kIL.js";import"./useOpenInteractionType-Dy7ksfAG.js";import"./useValueChanged-C7Se2VIl.js";import"./inertValue-Di45DeCM.js";import"./useTriggerSwitchTransition-Cu68QrPu.js";import"./useAnchoredPopupScrollLock-_sfnpePu.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CtCiQsvF.js";import"./PreviewCardPopup-DiAREfgU.js";import"./use-group-length-BwVPmBzu.js";import"./useTranslation-D5mGDwTN.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
