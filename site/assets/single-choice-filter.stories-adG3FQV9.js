import{j as i,r as m}from"./iframe-BsWaDHqt.js";import{S as l,F as p}from"./single-choice-filter-4V85wbQj.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-KBeOphks.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DS2vjJ2I.js";import"./createLucideIcon-BwWV958F.js";import"./AccordionPanel-e2Ls6eIs.js";import"./useControlled-Ha97C00z.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./useRenderElement-CvKsBIkS.js";import"./CompositeList-hAHtTOt3.js";import"./useCompositeListItem-EW1xUIq6.js";import"./useBaseUiId-DBUiQmlb.js";import"./reason-parts-DuLMboct.js";import"./useCollapsiblePanel-fAmovz29.js";import"./useTransitionStatus-D8NKz7cX.js";import"./useAnimationFrame-Cho3v70D.js";import"./useOnMount-80rbhp9Y.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-P-2zoOBN.js";import"./useValueAsRef-C9f1SXAP.js";import"./useOpenChangeComplete-CydM2L56.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CSbK7IT3.js";import"./RadioGroup-Cda9fgHj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BxolmXdq.js";import"./CompositeRoot-DEWAdNtU.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BntDsCmm.js";import"./CompositeItem-Dvaj1htg.js";import"./useCompositeItem-BOZOkZwv.js";import"./FieldItemContext-DXHXCUId.js";import"./useAriaLabelledBy-B8BK2BFl.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Coqvi3_Q.js";import"./radio-group-C0pt40z3.js";/* empty css                 */import"./check-Cj_xftQU.js";import"./circle-DdWnjH6N.js";import"./RadioIndicator-DqKejSam.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
