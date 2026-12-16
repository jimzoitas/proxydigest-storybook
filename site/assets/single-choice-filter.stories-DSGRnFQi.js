import{j as i,r as m}from"./iframe-BYpAoB9D.js";import{S as l,F as p}from"./single-choice-filter-CH5f1djG.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Ct9pjrsb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BXd6jel1.js";import"./createLucideIcon-CMvDxk2H.js";import"./AccordionPanel-C1ZMMY-1.js";import"./useControlled-YbCs8Dlr.js";import"./useIsoLayoutEffect-BgAPoJvs.js";import"./useRenderElement-GpeqIV8F.js";import"./CompositeList-Bdr6PP7m.js";import"./useCompositeListItem-C2AZfixZ.js";import"./useBaseUiId-BGvFe0E5.js";import"./reason-parts-Bh8lrvnU.js";import"./useCollapsiblePanel-CaiLQp7f.js";import"./useTransitionStatus-DDpov-BE.js";import"./useAnimationFrame-DNqlo5CN.js";import"./useOnMount-D-0M1rid.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BPuS_Jw8.js";import"./useValueAsRef-DIUZOM9e.js";import"./useOpenChangeComplete-D6qufJF8.js";import"./index-D8IHKqZS.js";import"./index-B6Y45I1G.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CHKdSRLE.js";import"./RadioGroup-DaiCDDcX.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BSsp_F6m.js";import"./CompositeRoot-DWYL7sYM.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Bt79W3cO.js";import"./CompositeItem-DhoO7V5i.js";import"./useCompositeItem-BsY1rJms.js";import"./FieldItemContext-B9X9vECI.js";import"./useAriaLabelledBy-CXjbLbJz.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BiZbaImI.js";import"./radio-group-dFj7IfK6.js";/* empty css                 */import"./check-2j4T2NeR.js";import"./circle-CikMWoCz.js";import"./RadioIndicator-BTBOv9zN.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
