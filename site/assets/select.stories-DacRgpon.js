import{j as e}from"./iframe-DzJC_pz5.js";import{S as h,a as f,b as v,c as x,d as g,e as S,f as t,g as k}from"./select-CJQrcQvg.js";import{S as L}from"./sparkles-DTEuXDiP.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CONVws1F.js";import"./createLucideIcon-BpZ0CQ0g.js";import"./floating-BNEmHnI0.js";import"./check-DbM2Lxgy.js";import"./SelectSeparator-Fz1Vyd82.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-DI-VUEeH.js";import"./ListboxSeparator-BMH5KNWl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-B8AgFhvu.js";import"./useIsoLayoutEffect-1FWGX0fU.js";import"./FloatingRootStore-n0L0dsXl.js";import"./useOpenChangeComplete-Cp6n8meT.js";import"./index-C8X9fELO.js";import"./index-dBr8Gtx_.js";import"./useAnimationFrame-BX10vh-K.js";import"./useOnMount-BSItqQ9r.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BQtQpz1U.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BUmLZqAk.js";import"./with-selector-CX3UGRYx.js";import"./useTimeout-jQ2bNSMx.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Wbou1yZJ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CPcelwol.js";import"./useValueAsRef-cxVSMg3j.js";import"./useLabelableId-CAPxboJc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-gQu3TFJH.js";import"./getPseudoElementBounds-D5c8Pwgh.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CBcNcRqB.js";import"./useOpenInteractionType-CbrZB51i.js";import"./useTypeahead-_UgVSM9v.js";import"./useButton-HFbwFBBg.js";import"./inertValue-e_XlmhIm.js";import"./CompositeList-CURAb4Ht.js";import"./useCompositeListItem-HEnOTlFk.js";import"./usePositioner-CD5km3Ji.js";import"./DirectionContext-DbxmK-7G.js";import"./useAnchoredPopupScrollLock-C9Nv9TEl.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BN5ohzPl.js";import"./composite-DrRmP47D.js";import"./CSPContext-tjxzyZaw.js";const b=[{value:"apple",label:"Apple",description:"Crisp and sweet"},{value:"banana",label:"Banana",description:"Soft, high in potassium"},{value:"cherry",label:"Cherry",description:"Small stone fruit"},{value:"grape",label:"Grape",description:"Grows in bunches"},{value:"pear",label:"Pear",description:"Juicy, grainy flesh"}],w=[{value:"long",label:"Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season"},...Array.from({length:39},(r,a)=>({value:`ingredient-${a+1}`,label:`Ingredient ${a+1}`}))];function j({size:r,appearance:a,disabled:y,invalid:A,placeholder:G,defaultOpen:I,options:d,withDescriptions:O=!1}){const u=a==="ai-workspace";return e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(h,{items:d,disabled:y,defaultOpen:I,defaultValue:null,children:[e.jsx(f,{"aria-label":"Ingredient",size:r,appearance:a,leadingIcon:u?e.jsx(L,{}):void 0,showIndicator:!u,"aria-invalid":A||void 0,children:e.jsx(v,{placeholder:G})}),e.jsx(x,{children:d.map(s=>e.jsx(t,{value:s.value,description:O?s.description:void 0,children:s.label},s.value))})]})})})}const We={title:"Design System Package/Select",parameters:{layout:"fullscreen"},args:{size:"medium",appearance:"default",disabled:!1,invalid:!1,placeholder:"Pick a fruit",defaultOpen:!1,options:b},argTypes:{size:{control:"inline-radio",options:["xsmall","small","medium","regular"]},appearance:{control:"inline-radio",options:["default","ai","ai-workspace"]},disabled:{control:"boolean"},invalid:{control:"boolean"},placeholder:{control:"text"},defaultOpen:{table:{disable:!0}},options:{table:{disable:!0}}},render:r=>e.jsx(j,{...r})},l={},i={args:{defaultOpen:!0}},o={args:{appearance:"ai",size:"small",placeholder:"Agent"}},n={args:{appearance:"ai-workspace",size:"small",placeholder:"Agent"}},p={args:{defaultOpen:!0},render:r=>e.jsx(j,{...r,withDescriptions:!0})},c={args:{defaultOpen:!0,options:w,placeholder:"Pick one"}},m={render:({size:r})=>e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(h,{defaultOpen:!0,defaultValue:"apple",items:b,children:[e.jsx(f,{"aria-label":"Ingredient",size:r,children:e.jsx(v,{})}),e.jsxs(x,{children:[e.jsxs(g,{children:[e.jsx(S,{children:"Fruit"}),e.jsx(t,{value:"apple",children:"Apple"}),e.jsx(t,{value:"pear",children:"Pear"})]}),e.jsx(k,{}),e.jsxs(g,{children:[e.jsx(S,{children:"Berries"}),e.jsx(t,{value:"cherry",children:"Cherry"}),e.jsx(t,{value:"grape",disabled:!0,children:"Grape"})]})]})]})})})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai",
    size: "small",
    placeholder: "Agent"
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai-workspace",
    size: "small",
    placeholder: "Agent"
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  },
  render: args => <ExampleSelect {...args} withDescriptions />
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    options: longList,
    placeholder: "Pick one"
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-select-story-frame">
      <div className="pf-select-story-field">
        <Select defaultOpen defaultValue="apple" items={fruits}>
          <SelectTrigger aria-label="Ingredient" size={size}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectGroupLabel>Fruit</SelectGroupLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="pear">Pear</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectGroupLabel>Berries</SelectGroupLabel>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="grape" disabled>
                Grape
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
}`,...m.parameters?.docs?.source}}};const Ne=["Playground","Open","AiAppearance","AiWorkspaceAppearance","WithDescription","LongList","WithGroups"];export{o as AiAppearance,n as AiWorkspaceAppearance,c as LongList,i as Open,l as Playground,p as WithDescription,m as WithGroups,Ne as __namedExportsOrder,We as default};
