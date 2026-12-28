import{j as i,r as m}from"./iframe-DKlsR6XM.js";import{S as l,F as p}from"./single-choice-filter-DaTX6z_y.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DcB5Lm4o.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Cqu_aLaE.js";import"./createLucideIcon-DBRTkUs4.js";import"./AccordionPanel-DPU7FsEz.js";import"./useControlled-UKjQJeGo.js";import"./useIsoLayoutEffect-BnKAN8VM.js";import"./useRenderElement-CLiMMVEF.js";import"./CompositeList-D2FIdYmN.js";import"./useCompositeListItem-DwVNHKiE.js";import"./useBaseUiId-JUgFtSut.js";import"./reason-parts-B8-hUmJo.js";import"./useCollapsiblePanel-ChHv0s1R.js";import"./useTransitionStatus-Ccnanaop.js";import"./useAnimationFrame-BrkQX-qO.js";import"./useOnMount-Blrq9ERs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DPjM2lmj.js";import"./useValueAsRef-C23J5UFp.js";import"./useOpenChangeComplete-COoYurnW.js";import"./index-GGqXh_l6.js";import"./index-348cnJUU.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BoQA8JIE.js";import"./RadioGroup-Bd5sZJRT.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BbdpcXJa.js";import"./CompositeRoot-DBuJIU42.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DYvfZaQG.js";import"./CompositeItem-fz_mDsZy.js";import"./useCompositeItem-Drp6XWMl.js";import"./FieldItemContext-tUx10jk_.js";import"./useAriaLabelledBy-ByN3rBbI.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DMpA857U.js";import"./radio-group-CENm3ZWn.js";/* empty css                 */import"./check-BIWe_Eha.js";import"./circle-CSYlKi54.js";import"./RadioIndicator-DvaQ2Nzt.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
