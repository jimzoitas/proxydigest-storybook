import{j as i,r as m}from"./iframe-BCOvUPOl.js";import{S as l,F as p}from"./single-choice-filter-BkohBUdx.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BH78_FHB.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DEQ83j-b.js";import"./createLucideIcon-DSRp39It.js";import"./AccordionPanel-2prz5Jat.js";import"./useControlled-B_gp5-_e.js";import"./useIsoLayoutEffect-BfeeZ0cz.js";import"./useRenderElement-D4mjL44Y.js";import"./CompositeList-qVwAY8dS.js";import"./useCompositeListItem-DTWsQI9f.js";import"./useBaseUiId-GDb0csOU.js";import"./reason-parts-D2wh1ym1.js";import"./useCollapsiblePanel-B7ksyLIH.js";import"./useTransitionStatus-CndqyST6.js";import"./useAnimationFrame-BzniOIrg.js";import"./useOnMount-DQ-4ceYv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DnLln9hq.js";import"./useValueAsRef-Dqk9hudp.js";import"./useOpenChangeComplete-CuKiJsiB.js";import"./index-HMjhDYT-.js";import"./index-Kd67dJ_k.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-ZppoeupD.js";import"./RadioGroup-BEpe-5ut.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CM3A66CC.js";import"./CompositeRoot-D5EyXpEC.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-C-jqksko.js";import"./CompositeItem-D23Y_CJ8.js";import"./useCompositeItem-j5vUlrxR.js";import"./FieldItemContext-CD4doez7.js";import"./useAriaLabelledBy-Ni9uNw7v.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-OfWcxJeF.js";import"./radio-group-C6o1BlKU.js";/* empty css                 */import"./check-BTjvPWuW.js";import"./circle-v3N0Ozed.js";import"./RadioIndicator-Bao47B1O.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
