import{L as l}from"./LandingPage-DaA2kV9f.js";import"./iframe-BqyRI7XT.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CC0jJBbN.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CD7ShFmX.js";import"./useRender-OJu6zkAC.js";import"./useRenderElement-DmpkSUlN.js";import"./Indicator-cRukDZSC.js";import"./cn-a2cGjBH1.js";import"./Button-C9BdQYkF.js";import"./useButton-4qVxQ8QD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CNWMITqV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CYY7wkSw.js";import"./createLucideIcon-BV7tV6Oc.js";import"./separator-DXGKRg1e.js";import"./Separator-i-Sa_uPY.js";import"./Typography-lBfDlBC_.js";import"./tooltip-BDThFpsJ.js";/* empty css                 */import"./overlay-anchored-CEQqlQEO.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-Bedk7My_.js";import"./ReactStore-J9G1XBVp.js";import"./index-l0XG_wcT.js";import"./index-hfHH_zDb.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bm5TGHuY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CjUqMSzB.js";import"./with-selector-Dm_YqNEm.js";import"./FloatingRootStore-CywdnQDE.js";import"./useOpenChangeComplete-5_5zF4ns.js";import"./useAnimationFrame-CBxNBtgK.js";import"./useOnMount-jiYv8M3Q.js";import"./useTimeout-B9skhjeI.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DeEut9uK.js";import"./store-BNnog4GV.js";import"./useValueAsRef-B8YGbS_J.js";import"./useBaseUiId-B89Jw3Eh.js";import"./safePolygon-BifxtSdQ.js";import"./useFocus-CyseS1XB.js";import"./usePopupHandleStore-BW6bq_Gw.js";import"./FloatingPortalLite-DGBxkaKp.js";import"./usePositioner-CObezFNP.js";import"./DirectionContext-DJ2NxFUL.js";import"./as-child-button-BdvSZ6q_.js";import"./overlay-events-6rdcp6gC.js";/* empty css                            */import"./PopoverPopup-C-aK5Yui.js";import"./useTriggerFocusGuards-C6L3X-u6.js";import"./useOpenInteractionType-BLmDZYBJ.js";import"./useValueChanged-BiCkL-d4.js";import"./inertValue-BDbPDorW.js";import"./useTriggerSwitchTransition-VmP-8NrQ.js";import"./useAnchoredPopupScrollLock-wHgOYlNS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CJ2dxkwq.js";import"./PreviewCardPopup-MkpkZtmj.js";import"./use-group-length-Kkx9mdvZ.js";import"./useTranslation-DGrvENSO.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
