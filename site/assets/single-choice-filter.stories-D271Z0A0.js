import{j as i,r as m}from"./iframe-jAnSH5Tf.js";import{S as l,F as p}from"./single-choice-filter-BtjJNAQ3.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CD2UOi8N.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DT0_D9OO.js";import"./createLucideIcon-CJq1-JxC.js";import"./AccordionPanel-C6DbgWbD.js";import"./useControlled-BCJz8S52.js";import"./useIsoLayoutEffect-BVITKmmJ.js";import"./useRenderElement-C_ZqbgEi.js";import"./CompositeList-9_kypjgP.js";import"./useCompositeListItem-Cm9nMv8A.js";import"./useBaseUiId-DYYp32w2.js";import"./reason-parts-CvzF1FHO.js";import"./useCollapsiblePanel-SgYvwIjk.js";import"./useTransitionStatus-DT9pWVUa.js";import"./useAnimationFrame-Bh7rBz5_.js";import"./useOnMount-CaB9gnqT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DVg2hEoH.js";import"./useValueAsRef-CcYcPtl7.js";import"./useOpenChangeComplete-Cm9eEDbO.js";import"./index-DFHsCDem.js";import"./index-pMdUYN2d.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Dtjz8CUJ.js";import"./RadioGroup-D7E-QJez.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CgFMXiVt.js";import"./CompositeRoot-DamUHSpf.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BEZZvgrA.js";import"./CompositeItem-Cv5ZlRZO.js";import"./useCompositeItem-BZCVr6gI.js";import"./FieldItemContext-B8unFHHP.js";import"./useAriaLabelledBy-DQLOfCcA.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BYPq1spK.js";import"./radio-group-JWyDGFp-.js";/* empty css                 */import"./check-CvPAwSJL.js";import"./circle-xU6GCKX6.js";import"./RadioIndicator-Dq15cgXw.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
