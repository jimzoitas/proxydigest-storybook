import{j as e}from"./iframe-D4wypHJ6.js";import{C as T,a as j,b as S,c as L,d as E,e as z,f as l,g as D,h as k,i as G,j as H}from"./combobox-BdMp7pT4.js";import{i as _}from"./input-sizes-Ca1GUdUz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./search-B8ULdSm0.js";import"./createLucideIcon-CgbRoxkD.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./input-T1svjr0u.js";import"./Input-DelCj8x5.js";import"./useIsoLayoutEffect-xuSdYMOu.js";import"./useRenderElement-DkSZA_VI.js";import"./useTimeout-ChnTSlWy.js";import"./useOnMount-BYiJwIWV.js";import"./useSetFieldFocused-C_5qyDOj.js";import"./useBaseUiId-PGIT4f3H.js";import"./reason-parts-CvUKBuVG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Dm6jjCCs.js";import"./floating-BNEmHnI0.js";import"./check-B5VOXq6t.js";import"./chevron-down-C12RVIOU.js";import"./getPseudoElementBounds-ChfR8cnU.js";import"./serializeValue-B8e3iXO-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./constants-BV1HYWpt.js";import"./useControlled-ObWIWxtg.js";import"./ListboxSeparator-00d44vRz.js";import"./FloatingRootStore-BKhZTNb6.js";import"./useOpenChangeComplete-BXkpgCRj.js";import"./index-BrPsrRZX.js";import"./index-Bj56nrCu.js";import"./useAnimationFrame-D9m7YVkp.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Df_FTOgd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./owner-CvMgaIeV.js";import"./index-XqRi-38L.js";import"./with-selector-SBUcsWy_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-COxHqkq2.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-B2_5_9Eu.js";import"./getHighlightReason-Jvb66aR0.js";import"./filter-CNrjvkF9.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-jvOqihOC.js";import"./DirectionContext-BjtbnZL7.js";import"./useTypeahead--LotTaOi.js";import"./useButton-93xT5wkQ.js";import"./inertValue-LPXeMeX1.js";import"./usePositioner-DzxuY76F.js";import"./useAnchoredPopupScrollLock-BBhIDZG9.js";import"./CompositeList-x-ucRO4p.js";import"./useCompositeListItem-ak5LgBqH.js";import"./useInitialLiveRegionTextMutation-DTIgbO5r.js";const{expect:s,userEvent:R,waitFor:N,within:r}=__STORYBOOK_MODULE_TEST__,M=["Apple","Banana","Cherry","Grape","Mango","Pear"],F=["Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season",...Array.from({length:59},(t,a)=>`Ingredient ${a+1}`)];function W(){return e.jsx(L,{children:t=>e.jsx(l,{value:t,children:t},t)})}function q({size:t,disabled:a,multiple:n,invalid:o,placement:c,valueLayout:i,width:u,defaultOpen:p,defaultInputValue:O,items:d}){const m=o||void 0,g=c==="input"&&!n;return e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-field",children:e.jsxs(T,{items:d,multiple:n,disabled:a,defaultOpen:p,defaultInputValue:O,defaultValue:n?[d[0],d[2]]:void 0,children:[g?e.jsx(j,{"aria-label":"Ingredient",placeholder:"Search ingredients",size:t,"aria-invalid":m}):e.jsx(k,{"aria-label":"Ingredient",size:t,"aria-invalid":m,valueLayout:i,children:e.jsx(G,{placeholder:"Pick ingredients"})}),e.jsxs(S,{width:u,children:[!g&&e.jsx(j,{"aria-label":"Search ingredients",placeholder:"Search",size:"small"}),e.jsx(H,{children:"No ingredients found"}),e.jsx(W,{})]})]})})})}const Je={title:"Design System Package/Combobox",parameters:{layout:"fullscreen"},args:{size:"medium",disabled:!1,multiple:!1,invalid:!1,placement:"input",valueLayout:"single-line",width:"default",defaultOpen:!1,items:M},argTypes:{size:{control:"inline-radio",options:_},disabled:{control:"boolean"},multiple:{control:"boolean"},invalid:{control:"boolean"},placement:{control:"inline-radio",options:["input","popup"]},valueLayout:{control:"inline-radio",options:["single-line","multiline"],if:{arg:"placement",eq:"popup"}},width:{control:"inline-radio",options:["default","search"]},defaultOpen:{table:{disable:!0}},defaultInputValue:{table:{disable:!0}},items:{table:{disable:!0}}},render:t=>e.jsx(q,{...t})},b={},h={args:{defaultOpen:!0}},x={args:{defaultOpen:!0,placement:"popup",multiple:!0}},B={name:F[0],metadata:"Supplier catalogue · Cold extraction, first harvest, single-estate production"},I={name:"Oat protein concentrate with a high fibre content for plant-based beverages and baking",metadata:"Organisation ingredient · Product reference OATPROTEINCONCENTRATEHIGHPROTEINHIGHFIBRE2026"},V=[{name:"Chickpea flour"},{name:"Brown rice flour",metadata:"Organization ingredient · BRF-204"},B,I];function P({item:t}){return e.jsxs("span",{children:[e.jsx("span",{children:t.name}),t.metadata&&e.jsx("span",{className:"pf-combobox-story-metadata",children:t.metadata})]})}function A({size:t,defaultValue:a,defaultOpen:n=!1}){return e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-review-field",children:e.jsxs(T,{items:V,defaultValue:a,defaultOpen:n,itemToStringLabel:o=>o.name,children:[e.jsx(k,{"aria-label":"Ingredient",size:t,valueLayout:"multiline",children:e.jsx(G,{children:o=>o?e.jsx(P,{item:o}):"Pick an ingredient"})}),e.jsxs(S,{width:"search",children:[e.jsx(j,{"aria-label":"Search ingredients",placeholder:"Search ingredients"}),e.jsx(L,{children:o=>e.jsx(l,{value:o,children:e.jsx(P,{item:o})},o.name)})]})]})})})}const f={parameters:{controls:{include:["size"]},docs:{description:{story:"Select an ingredient with metadata to see the field grow. The search popup opens at 400px for this compact field when space permits. Resize the viewport to check the narrower layout."}}},render:({size:t})=>e.jsx(A,{size:t,defaultValue:V[0]}),play:async({canvasElement:t})=>{const a=r(t).getByRole("combobox",{name:"Ingredient"}),n=r(t.ownerDocument.body),o=a.getBoundingClientRect().height;await R.click(a),await R.type(await n.findByRole("combobox",{name:"Search ingredients"}),"Brown"),await n.findByRole("option",{name:/^Brown rice flour/}),await R.keyboard("{ArrowDown}{Enter}");const c=await r(a).findByText("Organization ingredient · BRF-204");if(await N(()=>s(a).toHaveFocus()),o>0){const i=a.getBoundingClientRect();await s(i.height).toBeGreaterThanOrEqual(o),await s(c.getBoundingClientRect().bottom).toBeLessThanOrEqual(i.bottom)}}},w={parameters:{controls:{include:["size"]},docs:{description:{story:"Long ingredient names and details wrap inside the search popup, including the checked option. The field keeps its own width."}}},render:({size:t})=>e.jsx(A,{size:t,defaultValue:B,defaultOpen:!0}),play:async({canvasElement:t})=>{const n=await r(t.ownerDocument.body).findByRole("listbox"),o=r(n).getByRole("option",{selected:!0}),c=[r(o).getByText(B.name),r(n).getByText(I.name)],i=r(n).getByText(I.metadata);await s(r(o).getByText(B.metadata)).toBeVisible();const u=r(t).getByRole("combobox",{name:"Ingredient"}),p=n.closest(".pf-combobox-popup");p&&u.clientWidth>0&&await N(()=>{const O=parseFloat(getComputedStyle(p).getPropertyValue("--available-width")),d=Math.min(O,Math.max(400,u.getBoundingClientRect().width));s(p.getBoundingClientRect().width).toBeCloseTo(d,0);const m=t.ownerDocument.createRange();for(const g of c)m.selectNodeContents(g),s(m.getClientRects().length).toBeGreaterThan(1);s(i.scrollWidth).toBeLessThanOrEqual(i.clientWidth+1)})}},y={args:{defaultOpen:!0,defaultInputValue:"zzz"}},C={args:{defaultOpen:!0,items:F}},v={render:({size:t})=>e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-field",children:e.jsxs(T,{defaultOpen:!0,children:[e.jsx(j,{"aria-label":"Ingredient",placeholder:"Search ingredients",size:t}),e.jsx(S,{children:e.jsxs(L,{children:[e.jsxs(E,{children:[e.jsx(z,{children:"Fruit"}),e.jsx(l,{value:"Apple",children:"Apple"}),e.jsx(l,{value:"Pear",children:"Pear"})]}),e.jsx(D,{}),e.jsxs(E,{children:[e.jsx(z,{children:"Berries"}),e.jsx(l,{value:"Cherry",children:"Cherry"}),e.jsx(l,{value:"Grape",disabled:!0,children:"Grape"})]})]})})]})})})};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"{}",...b.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    placement: "popup",
    multiple: true
  }
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["size"]
    },
    docs: {
      description: {
        story: "Select an ingredient with metadata to see the field grow. The search popup opens at 400px for this compact field when space permits. Resize the viewport to check the narrower layout."
      }
    }
  },
  render: ({
    size
  }) => <ReviewPicker size={size} defaultValue={reviewIngredients[0]} />,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("combobox", {
      name: "Ingredient"
    });
    const page = within(canvasElement.ownerDocument.body);
    const singleLineHeight = trigger.getBoundingClientRect().height;
    await userEvent.click(trigger);
    await userEvent.type(await page.findByRole("combobox", {
      name: "Search ingredients"
    }), "Brown");
    await page.findByRole("option", {
      name: /^Brown rice flour/
    });
    await userEvent.keyboard("{ArrowDown}{Enter}");
    const metadata = await within(trigger).findByText("Organization ingredient · BRF-204");
    await waitFor(() => expect(trigger).toHaveFocus());
    if (singleLineHeight > 0) {
      const field = trigger.getBoundingClientRect();
      await expect(field.height).toBeGreaterThanOrEqual(singleLineHeight);
      await expect(metadata.getBoundingClientRect().bottom).toBeLessThanOrEqual(field.bottom);
    }
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["size"]
    },
    docs: {
      description: {
        story: "Long ingredient names and details wrap inside the search popup, including the checked option. The field keeps its own width."
      }
    }
  },
  render: ({
    size
  }) => <ReviewPicker size={size} defaultValue={oliveOil} defaultOpen />,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const list = await page.findByRole("listbox");
    const checkedOption = within(list).getByRole("option", {
      selected: true
    });
    const names = [within(checkedOption).getByText(oliveOil.name), within(list).getByText(oatProtein.name)];
    const details = within(list).getByText(oatProtein.metadata);
    await expect(within(checkedOption).getByText(oliveOil.metadata)).toBeVisible();
    const trigger = within(canvasElement).getByRole("combobox", {
      name: "Ingredient"
    });
    const popup = list.closest(".pf-combobox-popup");
    if (popup && trigger.clientWidth > 0) {
      // The portable story runner has no layout. In Storybook, measure the real portal.
      await waitFor(() => {
        const available = parseFloat(getComputedStyle(popup).getPropertyValue("--available-width"));
        const expected = Math.min(available, Math.max(400, trigger.getBoundingClientRect().width));
        expect(popup.getBoundingClientRect().width).toBeCloseTo(expected, 0);
        const range = canvasElement.ownerDocument.createRange();
        for (const name of names) {
          range.selectNodeContents(name);
          expect(range.getClientRects().length).toBeGreaterThan(1);
        }
        expect(details.scrollWidth).toBeLessThanOrEqual(details.clientWidth + 1);
      });
    }
  }
}`,...w.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    defaultInputValue: "zzz"
  }
}`,...y.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    items: longList
  }
}`,...C.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-combobox-story-frame">
      <div className="pf-combobox-story-field">
        <Combobox defaultOpen>
          <ComboboxInput aria-label="Ingredient" placeholder="Search ingredients" size={size} />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxGroup>
                <ComboboxGroupLabel>Fruit</ComboboxGroupLabel>
                <ComboboxItem value="Apple">Apple</ComboboxItem>
                <ComboboxItem value="Pear">Pear</ComboboxItem>
              </ComboboxGroup>
              <ComboboxSeparator />
              <ComboboxGroup>
                <ComboboxGroupLabel>Berries</ComboboxGroupLabel>
                <ComboboxItem value="Cherry">Cherry</ComboboxItem>
                <ComboboxItem value="Grape" disabled>
                  Grape
                </ComboboxItem>
              </ComboboxGroup>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
}`,...v.parameters?.docs?.source}}};const Qe=["Playground","Open","PopupSearch","IngredientReview","PopupSearchMultiline","Empty","LongList","WithGroups"];export{y as Empty,f as IngredientReview,C as LongList,h as Open,b as Playground,x as PopupSearch,w as PopupSearchMultiline,v as WithGroups,Qe as __namedExportsOrder,Je as default};
