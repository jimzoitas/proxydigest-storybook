import{j as i,r as m}from"./iframe-rrSocka_.js";import{S as l,F as p}from"./single-choice-filter-D6G213rf.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BYCVgbiQ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-ZhoWyczc.js";import"./createLucideIcon-BRKMT2FJ.js";import"./AccordionPanel-CREElMRt.js";import"./useControlled-DkTOp9NO.js";import"./useIsoLayoutEffect-CE65v6or.js";import"./useRenderElement-BFObgOOW.js";import"./CompositeList-CzwxS2T2.js";import"./useCompositeListItem-CjlC6HBt.js";import"./useBaseUiId-DeD9fSln.js";import"./reason-parts-CICH0yrE.js";import"./useCollapsiblePanel-C5FuTUqj.js";import"./useTransitionStatus-DdDUYgeE.js";import"./useAnimationFrame-CN0VQa6R.js";import"./useOnMount-BZTwmXZB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DENFLKEO.js";import"./useValueAsRef-DiRETjf5.js";import"./useOpenChangeComplete-hWzgIg0q.js";import"./index-DIg7h-xP.js";import"./index-C3GEyLXd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DwAMj3wM.js";import"./RadioGroup-D5ZVXapM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-D7X_dLKR.js";import"./CompositeRoot-DZu25Dmq.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-uCzQZ_cT.js";import"./CompositeItem-XmINrPCy.js";import"./useCompositeItem-ByF3_yOv.js";import"./FieldItemContext-D0JEJEY4.js";import"./useAriaLabelledBy-BaT7xnqH.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BCidX2_9.js";import"./radio-group-Dpml3DRe.js";/* empty css                 */import"./check-BDRvbqfI.js";import"./circle-BL6PD1EH.js";import"./RadioIndicator-Bu6cfmq-.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
