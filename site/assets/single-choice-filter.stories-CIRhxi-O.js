import{j as i,r as m}from"./iframe-C4V9yRnO.js";import{S as l,F as p}from"./single-choice-filter-D8ZNLVat.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CE6WnwZT.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DViyBw_E.js";import"./createLucideIcon-DZwQi5_d.js";import"./AccordionPanel-0GK2hsPK.js";import"./useControlled-DzVvfyrM.js";import"./useIsoLayoutEffect-B28sS3cI.js";import"./useRenderElement-FEQBGL5D.js";import"./CompositeList-BsVcxIBo.js";import"./useCompositeListItem-Cb09FeGg.js";import"./useBaseUiId-Dezkdn4m.js";import"./reason-parts-BkO3B60O.js";import"./useCollapsiblePanel-CqDdPCVn.js";import"./useTransitionStatus-DTQV8O5s.js";import"./useAnimationFrame-o2qo8exw.js";import"./useOnMount-DvDvUKAs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-2Dq8fKRL.js";import"./useValueAsRef-GnOBNLFW.js";import"./useOpenChangeComplete-BeQb96bu.js";import"./index-CFIP3LCa.js";import"./index-Cx6cGbhr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-f5UCe-Ac.js";import"./RadioGroup-CvK9AOIy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BvFEaapl.js";import"./CompositeRoot-B8HaO58s.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BfpfRhh6.js";import"./CompositeItem-twaIMU-O.js";import"./useCompositeItem-hLb0UbY0.js";import"./FieldItemContext-hNwNFJps.js";import"./useAriaLabelledBy-ChwBsNVZ.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C4xodncD.js";import"./radio-group-C1Z_PlDc.js";/* empty css                 */import"./check-B4JW2pEm.js";import"./circle-CqMf1zHG.js";import"./RadioIndicator-CwBEH0ph.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
