import{j as i,r as m}from"./iframe-D8FNQgxf.js";import{S as l,F as p}from"./single-choice-filter-CpCJ1Fq7.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Opk-_s8F.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BENjvgwq.js";import"./createLucideIcon-CGR1Q9zB.js";import"./AccordionPanel-RaEwj6wq.js";import"./useControlled-CsnQJeCf.js";import"./useIsoLayoutEffect-D1RB0dzU.js";import"./useRenderElement-BO4PJQui.js";import"./CompositeList-ClU7f7rB.js";import"./useCompositeListItem-CU3_54sk.js";import"./useBaseUiId-8-y_KJNT.js";import"./reason-parts-CVoeFi1e.js";import"./useCollapsiblePanel-U5tRfoT6.js";import"./useTransitionStatus-Dk4sKdCE.js";import"./useAnimationFrame-E7kvnAU4.js";import"./useOnMount-CJNdQ3_g.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CosnqtH5.js";import"./useValueAsRef-Ba0i8lPe.js";import"./useOpenChangeComplete-G4mCNxQT.js";import"./index-CJH8hT2g.js";import"./index-Pi21pPNA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-C2XSa-da.js";import"./RadioGroup-B0dhITLK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-C-2g2SIa.js";import"./CompositeRoot-BOBSJ9kz.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CQsR29Ip.js";import"./CompositeItem-rTbBl6lt.js";import"./useCompositeItem-CgMv-CrM.js";import"./FieldItemContext-D9iaxRvg.js";import"./useAriaLabelledBy-CJTYD6EU.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Sr4wmEQV.js";import"./radio-group-hodKVxXj.js";/* empty css                 */import"./check-BeK-hmrH.js";import"./circle-DDdmn-j3.js";import"./RadioIndicator-Npmoi6PY.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
