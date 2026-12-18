import{j as i,r as m}from"./iframe-BmFy8gx5.js";import{S as l,F as p}from"./single-choice-filter-DLn81Q_-.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BFBVnif4.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DKu55KUe.js";import"./createLucideIcon-DdAF4A4O.js";import"./AccordionPanel-Br6eK6Y4.js";import"./useControlled-BYdBo8zx.js";import"./useIsoLayoutEffect-CMpXMOSj.js";import"./useRenderElement-BRUWmUsH.js";import"./CompositeList-C-YaDED7.js";import"./useCompositeListItem-C0_aogyM.js";import"./useBaseUiId-C8bLMbVc.js";import"./reason-parts-Chyi0V44.js";import"./useCollapsiblePanel-Cxkwhi9a.js";import"./useTransitionStatus-Cy6IttdT.js";import"./useAnimationFrame-DJZ-Hyvf.js";import"./useOnMount-BomyEwcx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CssjjJGf.js";import"./useValueAsRef-BJ_y1Q__.js";import"./useOpenChangeComplete-jlh0XFma.js";import"./index-C0HSthtJ.js";import"./index-Bl0Mu4Nq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-D27Z3OPS.js";import"./RadioGroup-jyivO3eu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Ba4IRims.js";import"./CompositeRoot-C6n1_W-L.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BZDtEjic.js";import"./CompositeItem-CY0mZoP1.js";import"./useCompositeItem-BhZzpmMW.js";import"./FieldItemContext-B2JvZVkv.js";import"./useAriaLabelledBy-8V0WmTi6.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BtNHf73Z.js";import"./radio-group-DMpDqlLY.js";/* empty css                 */import"./check-CKaGoZhB.js";import"./circle-DSrm3QKz.js";import"./RadioIndicator-qZE_1As8.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
