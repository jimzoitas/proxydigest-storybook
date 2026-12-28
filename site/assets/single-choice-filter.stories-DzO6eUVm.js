import{j as i,r as m}from"./iframe-9vHCk13H.js";import{S as l,F as p}from"./single-choice-filter-DMLVDDFr.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BXNLWLWx.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-EgWLvpah.js";import"./createLucideIcon-A_HrEFZl.js";import"./AccordionPanel-DnnR84wx.js";import"./useControlled-DoF6pZFz.js";import"./useIsoLayoutEffect-CQrBOO-Q.js";import"./useRenderElement-CEoqrs7D.js";import"./CompositeList-_fiyPrl8.js";import"./useCompositeListItem-WyDLOvkd.js";import"./useBaseUiId-D55QBif9.js";import"./reason-parts-B1ItN28o.js";import"./useCollapsiblePanel-ByDt8gOe.js";import"./useTransitionStatus-lrg2kPqL.js";import"./useAnimationFrame-DWeSlrue.js";import"./useOnMount-CajhSXcq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DAEBCcX4.js";import"./useValueAsRef-DOs59A7I.js";import"./useOpenChangeComplete-CwmywebT.js";import"./index-CGT1Q1B9.js";import"./index-By3fwoPL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-E6VPrajO.js";import"./RadioGroup-BEn8tNTG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-B8oNLkpy.js";import"./CompositeRoot-DkzhnjJf.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-C9my5kYy.js";import"./CompositeItem-DfLiOkV6.js";import"./useCompositeItem-6F3mlqiS.js";import"./FieldItemContext-Cutl0lyf.js";import"./useAriaLabelledBy-CMtfJqoA.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CPcEdqBt.js";import"./radio-group-CyuR-JnU.js";/* empty css                 */import"./check-hhJsmQx9.js";import"./circle-Dj223XpF.js";import"./RadioIndicator-Cbh8LQix.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
