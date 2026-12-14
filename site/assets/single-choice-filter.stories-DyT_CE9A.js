import{j as i,r as m}from"./iframe-BoKmal37.js";import{S as l,F as p}from"./single-choice-filter-DjVA95db.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-4HWiGuHJ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-7GFgzRFR.js";import"./createLucideIcon-DGnR6i5e.js";import"./AccordionPanel-B45_1K0X.js";import"./useControlled-gLTV26S_.js";import"./useIsoLayoutEffect-rr3doCLQ.js";import"./useRenderElement--7wbqivH.js";import"./CompositeList-CBvDRWYd.js";import"./useCompositeListItem-PGOtOcD6.js";import"./useBaseUiId-DrPWo2yB.js";import"./reason-parts-DlQXkloK.js";import"./useCollapsiblePanel-_0EoeuqG.js";import"./useTransitionStatus-BvptUQzi.js";import"./useAnimationFrame-cxghULwK.js";import"./useOnMount-B3EognQt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CH7IJNrN.js";import"./useValueAsRef-DsQJubK9.js";import"./useOpenChangeComplete-B5cZq8e9.js";import"./index-CjAr7QnP.js";import"./index-BHd8oUH9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DoSxRSrh.js";import"./RadioGroup-D0RjaNCW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-B7tMFsS6.js";import"./CompositeRoot-DsptCtXB.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-CLCizIR2.js";import"./CompositeItem-DxxCj8qX.js";import"./useCompositeItem-BwIdSP-L.js";import"./FieldItemContext-CXt5PiD1.js";import"./useAriaLabelledBy-BwFJZtXN.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BNqvqEcQ.js";import"./radio-group-CHIePkmJ.js";/* empty css                 */import"./check-DTfig5Tq.js";import"./circle-CaIvjjH1.js";import"./RadioIndicator-mw7GbUa9.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
